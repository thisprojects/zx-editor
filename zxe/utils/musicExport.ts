import { MusicInstrument, MusicPattern, NoteName, NOTE_OFF } from '@/types';
import { NOTE_NAMES, MIN_OCTAVE, MAX_OCTAVE, noteToPeriod } from '@/constants';
import { prefixLabels } from './export';

interface MusicExportParams {
  patterns: MusicPattern[];
  instruments: MusicInstrument[];
  orderList: number[];
  ticksPerRow: number;
  fileName: string;
  // Data and player only (no ORG, main loop or END), for INCLUDE in a game.
  library?: boolean;
}

const NOTE_NONE = 0xff;
const NOTE_OFF_BYTE = 0xfe;
const INST_NONE = 0xff;
const NO_NOISE = 0xff;
const VOL_USE_ENVELOPE = 0xff;
const ENVELOPE_LEN = 16; // fixed-length envelopes keep the exported player simple

function hex(n: number): string {
  return `$${(n & 0xff).toString(16).padStart(2, '0').toUpperCase()}`;
}

function noteIndex(note: NoteName, octave: number): number {
  return octave * NOTE_NAMES.length + NOTE_NAMES.indexOf(note);
}

function fitEnvelope(env: number[], loopStart: number): { steps: number[]; loop: number } {
  const steps = Array.from({ length: ENVELOPE_LEN }, (_, i) => env[i] ?? env[env.length - 1] ?? 0);
  const loop = Math.max(0, Math.min(ENVELOPE_LEN - 1, loopStart));
  return { steps, loop };
}

// What a game calls. These keep their names in a library export; every other
// label and constant is prefixed with the file name.
const LIBRARY_API = ['music_init', 'music_tick', 'music_lend', 'music_sfx_mixer', 'music_return', 'music_ay_write'];

// The Z80 player, the same for every tune.
const PLAYER = `; -----------------------------------------------------------------------------
; Player State (per-channel tables are indexed 0-2)
; -----------------------------------------------------------------------------
cur_order_pos:  defb 0
cur_row:        defb 0
cur_tick:       defb 0
cur_pattern:    defb 0
noise_period:   defb 0
mix_bits:       defb 0          ; mixer being built, 1 = on
mix_borrowed:   defb 0          ; non-zero while an effect is using noise
ch_active:      defb 0,0,0
ch_inst:        defb INST_NONE,INST_NONE,INST_NONE
ch_fixed_vol:   defb VOL_ENVELOPE,VOL_ENVELOPE,VOL_ENVELOPE
ch_env_step:    defb 0,0,0
ch_period:      defw 0,0,0
ch_lent:        defb 0,0,0      ; non-zero = the game owns this channel
ch_lent_mix:    defb 0,0,0      ; the game's mixer bits: 1 = tone, 2 = noise
ch_tone_bit:    defb 1,2,4

; -----------------------------------------------------------------------------
; music_init - call before the first music_tick, or to restart the tune
; Modifies: AF, BC, DE, HL
; -----------------------------------------------------------------------------
music_init:
        ld      hl,cur_order_pos
        ld      b,ch_tone_bit-cur_order_pos
_mt_clear:
        ld      (hl),0
        inc     hl
        djnz    _mt_clear
        ld      hl,ch_inst
        ld      b,6                 ; ch_inst and ch_fixed_vol
_mt_clear_ff:
        ld      (hl),$FF
        inc     hl
        djnz    _mt_clear_ff
        ld      e,0
        ld      a,8
        call    music_ay_write
        inc     a
        call    music_ay_write
        inc     a
        call    music_ay_write
        ld      e,$FF               ; everything off
        ld      a,7
        call    music_ay_write
        ret

; -----------------------------------------------------------------------------
; music_ay_write - A = register, E = value. Modifies: nothing
; -----------------------------------------------------------------------------
music_ay_write:
        push    bc
        ld      bc,AY_SEL
        out     (c),a
        ld      b,AY_DATA/256
        out     (c),e
        pop     bc
        ret

; -----------------------------------------------------------------------------
; music_tick - call once per 50Hz frame (e.g. after halt in the main loop)
; Modifies: AF, BC, DE, HL, IX
; -----------------------------------------------------------------------------
music_tick:
        ld      a,(cur_tick)
        or      a
        jr      nz,_mt_count
        call    _mt_play_row
        ld      a,TICKS_PER_ROW-1   ; this frame is the first of the row
        jr      _mt_counted
_mt_count:
        dec     a
_mt_counted:
        ld      (cur_tick),a
        call    _mt_mixer
        ld      bc,0
        call    _mt_volume
        ld      bc,1
        call    _mt_volume
        ld      bc,2
        jp      _mt_volume

; -----------------------------------------------------------------------------
; Lending a channel to a sound effect. A = channel (0=A, 1=B, 2=C).
; While a channel is lent, the player leaves its tone, volume and mixer bits
; alone, so the game can write them with music_ay_write. The tune keeps time, and
; music_return picks it up again. Modifies: AF, BC, DE, HL
;
;   music_lend      - borrow channel A (starts with tone on)
;   music_sfx_mixer - set the borrowed channel's mixer: E = 1 tone, 2 noise,
;                     3 both, 0 neither
;   music_return    - give the channel back
; -----------------------------------------------------------------------------
music_lend:
        ld      c,a
        ld      b,0
        ld      hl,ch_lent
        add     hl,bc
        ld      (hl),1
        ld      e,1
        jr      _mt_set_lent_mix
music_sfx_mixer:
        ld      c,a
        ld      b,0
_mt_set_lent_mix:
        ld      hl,ch_lent_mix
        add     hl,bc
        ld      (hl),e
        jp      _mt_mixer
music_return:
        ld      c,a
        ld      b,0
        ld      hl,ch_lent
        add     hl,bc
        ld      (hl),b
        ld      a,c
        add     a,8
        ld      e,b
        call    music_ay_write            ; silent until the next tick
        call    _mt_write_period
        jp      _mt_mixer

; Reads each channel's cell at cur_row, then advances the row and order.
_mt_play_row:
        ld      a,(cur_order_pos)
        ld      l,a
        ld      h,0
        ld      de,order_table
        add     hl,de
        ld      a,(hl)
        ld      (cur_pattern),a
        ld      b,0
        call    _mt_play_channel
        ld      b,1
        call    _mt_play_channel
        ld      b,2
        call    _mt_play_channel
        ld      a,(cur_pattern)
        ld      l,a
        ld      h,0
        ld      de,pattern_rows_table
        add     hl,de
        ld      a,(hl)              ; A = row count for this pattern
        ld      hl,cur_row
        inc     (hl)
        cp      (hl)
        ret     nz
        ld      (hl),0
        ld      a,(cur_order_pos)
        inc     a
        cp      ORDER_LENGTH
        jr      nz,_mt_no_wrap
        xor     a
_mt_no_wrap:
        ld      (cur_order_pos),a
        ret

; B = channel (0-2). Modifies AF, BC, DE, HL, IX.
_mt_play_channel:
        push    bc
        ld      a,b
        add     a,a
        ld      l,a
        ld      h,0
        ld      de,channel_table_ptrs
        add     hl,de
        ld      e,(hl)
        inc     hl
        ld      d,(hl)              ; DE = pattern_chB_table
        ld      a,(cur_pattern)
        add     a,a
        ld      l,a
        ld      h,0
        add     hl,de
        ld      e,(hl)
        inc     hl
        ld      d,(hl)              ; DE = rows for this pattern and channel
        ld      a,(cur_row)
        ld      l,a
        ld      h,0
        ld      c,l
        ld      b,h
        add     hl,hl
        add     hl,hl
        add     hl,bc               ; row*5
        add     hl,de
        push    hl
        pop     ix                  ; IX = note,inst,vol,fx,param
        pop     bc
        ld      c,b
        ld      b,0                 ; BC = channel
        ld      a,(ix+0)
        cp      NOTE_NONE
        ret     z
        cp      NOTE_OFF
        jr      nz,_mt_new_note
        ld      hl,ch_active
        add     hl,bc
        ld      (hl),0
        ret
_mt_new_note:
        ld      hl,ch_active
        add     hl,bc
        ld      (hl),1
        ld      hl,ch_inst
        add     hl,bc
        ld      a,(ix+1)
        ld      (hl),a
        ld      hl,ch_fixed_vol
        add     hl,bc
        ld      a,(ix+2)
        ld      (hl),a
        ld      hl,ch_env_step
        add     hl,bc
        ld      (hl),0
        ld      a,(ix+0)
        add     a,a
        ld      e,a
        ld      d,0
        ld      hl,period_table
        add     hl,de
        ld      e,(hl)
        inc     hl
        ld      d,(hl)              ; DE = tone period
        ld      hl,ch_period
        add     hl,bc
        add     hl,bc
        ld      (hl),e
        inc     hl
        ld      (hl),d
        call    _mt_noise_of
        cp      NO_NOISE
        jr      z,_mt_no_new_noise
        ld      (noise_period),a    ; the latest drum sets the noise pitch
_mt_no_new_noise:
        ld      hl,ch_lent
        add     hl,bc
        ld      a,(hl)
        or      a
        ret     nz

; BC = channel. Writes its stored tone period. Modifies AF, DE, HL.
_mt_write_period:
        ld      hl,ch_period
        add     hl,bc
        add     hl,bc
        ld      e,(hl)
        inc     hl
        ld      d,(hl)
        ld      a,c
        add     a,a                 ; fine register = channel*2
        call    music_ay_write
        inc     a                   ; coarse register
        ld      e,d
        jp      music_ay_write

; BC = channel. Returns A = its instrument's noise period, or NO_NOISE.
; Modifies AF, DE, HL.
_mt_noise_of:
        ld      hl,ch_inst
        add     hl,bc
        ld      a,(hl)
        cp      INSTRUMENT_COUNT    ; also catches INST_NONE
        jr      nc,_mt_no_noise
        ld      e,a
        ld      d,0
        ld      hl,instrument_noise_table
        add     hl,de
        ld      a,(hl)
        ret
_mt_no_noise:
        ld      a,NO_NOISE
        ret

; Builds AY register 7 from all three channels. Modifies AF, BC, DE, HL.
_mt_mixer:
        xor     a
        ld      (mix_bits),a
        ld      (mix_borrowed),a
        ld      bc,0
_mt_mix_next:
        ld      hl,ch_lent
        add     hl,bc
        ld      a,(hl)
        or      a
        jr      z,_mt_mix_tune
        ld      hl,ch_lent_mix
        add     hl,bc
        ld      a,(hl)
        bit     1,a
        jr      z,_mt_mix_have
        ld      hl,mix_borrowed
        ld      (hl),1
        jr      _mt_mix_have
_mt_mix_tune:
        ld      hl,ch_active
        add     hl,bc
        ld      a,(hl)
        or      a
        jr      z,_mt_mix_have      ; A = 0: silent
        call    _mt_noise_of
        cp      NO_NOISE
        ld      a,1                 ; tone
        jr      z,_mt_mix_have
        ld      a,3                 ; tone and noise
_mt_mix_have:
        ld      d,a                 ; D = 1 tone, 2 noise
        ld      hl,ch_tone_bit
        add     hl,bc
        ld      e,(hl)
        ld      hl,mix_bits
        bit     0,d
        jr      z,_mt_mix_noise
        ld      a,(hl)
        or      e
        ld      (hl),a
_mt_mix_noise:
        bit     1,d
        jr      z,_mt_mix_done
        ld      a,e
        add     a,a
        add     a,a
        add     a,a                 ; noise bits are 3 places up
        or      (hl)
        ld      (hl),a
_mt_mix_done:
        inc     c
        ld      a,c
        cp      3
        jr      nz,_mt_mix_next
        ld      a,(mix_borrowed)
        or      a
        jr      nz,_mt_mix_write    ; an effect owns the noise pitch
        ld      a,(noise_period)
        ld      e,a
        ld      a,6
        call    music_ay_write
_mt_mix_write:
        ld      a,(mix_bits)
        cpl                         ; the chip uses 0 = on
        and     $3F
        or      $C0
        ld      e,a
        ld      a,7
        jp      music_ay_write

; BC = channel. Works out this frame's volume, steps the envelope, and writes
; the volume unless the channel is lent. Modifies AF, DE, HL.
_mt_volume:
        ld      hl,ch_active
        add     hl,bc
        ld      a,(hl)
        or      a
        jr      z,_mt_vol_write     ; A = 0
        ld      hl,ch_inst
        add     hl,bc
        ld      a,(hl)
        cp      INSTRUMENT_COUNT
        jr      c,_mt_vol_known
        xor     a
        jr      _mt_vol_write
_mt_vol_known:
        ld      d,a                 ; D = instrument
        ld      hl,ch_fixed_vol
        add     hl,bc
        ld      a,(hl)
        cp      VOL_ENVELOPE
        jr      nz,_mt_vol_write
        ld      a,d
        add     a,a
        ld      e,a
        ld      d,0
        ld      hl,instrument_env_table
        add     hl,de
        ld      e,(hl)
        inc     hl
        ld      d,(hl)              ; DE = envelope
        ld      hl,ch_env_step
        add     hl,bc
        ld      a,(hl)
        push    af                  ; A = current step
        inc     a
        cp      ENV_LEN
        jr      nz,_mt_vol_step
        push    hl
        push    de
        ld      hl,ch_inst
        add     hl,bc
        ld      e,(hl)
        ld      d,0
        ld      hl,instrument_loop_table
        add     hl,de
        ld      a,(hl)
        pop     de
        pop     hl
_mt_vol_step:
        ld      (hl),a
        pop     af
        ld      l,a
        ld      h,0
        add     hl,de
        ld      a,(hl)              ; A = volume for this step
_mt_vol_write:
        ld      e,a
        ld      hl,ch_lent
        add     hl,bc
        ld      a,(hl)
        or      a
        ret     nz
        ld      a,c
        add     a,8
        jp      music_ay_write
`;

// Builds a pasmo-assemblable .asm: an AY tone-period table, per-instrument
// volume envelopes and noise settings, pattern/order data, and a 50Hz player.
// With `library` set there is no ORG, main loop or END, so a game can INCLUDE
// the file. Register conventions mirror utils/ayEmulator.ts: the player builds
// the mixer byte with 1=ON and inverts it to the chip's active-low format only
// when it writes AY register 7.
//
// The effect/param columns are exported for reference but not played.
export function buildMusicASM({ patterns, instruments, orderList, ticksPerRow, fileName, library = false }: MusicExportParams): string {
  const lines: string[] = [];
  const order = orderList.length ? orderList : [0];

  lines.push('; ZX Spectrum 128K AY-3-8912 Tracker Music Data');
  lines.push('; Generated by ZX Spectrum Music Editor');
  lines.push(';');
  if (library) {
    lines.push(`; Library export: add  INCLUDE "${fileName}_lib.asm"  to your program, after`);
    lines.push('; your own code. Call music_init once, then music_tick every frame.');
    lines.push(';');
    lines.push(`; Your program can call: ${LIBRARY_API.slice(0, 3).join(', ')},`);
    lines.push(`; ${LIBRARY_API.slice(3).join(', ')}.`);
    lines.push('; Every other label and constant here starts with the file name.');
  } else {
    lines.push(`; Assemble: pasmo --tapbas ${fileName}.asm ${fileName}.tap`);
    lines.push(`; Run:      fuse --machine 128 ${fileName}.tap   (a 48K has no AY chip)`);
    lines.push('; (The BASIC loader starts it with RANDOMIZE USR 32768)');
  }
  lines.push(';');
  lines.push(`; Patterns: ${patterns.length}, Instruments: ${instruments.length}, Order length: ${order.length}`);
  lines.push(`; Ticks per row: ${ticksPerRow} (50Hz frames)`);
  lines.push(';');
  lines.push('; NOTE: the effect/param columns are exported for reference but not played.');
  lines.push('');
  if (!library) {
    lines.push('        org     $8000');
    lines.push('');
  }

  lines.push('; -----------------------------------------------------------------------------');
  lines.push('; Constants');
  lines.push('; -----------------------------------------------------------------------------');
  lines.push('AY_SEL          equ $FFFD       ; AY register select port (128K)');
  lines.push('AY_DATA         equ $BFFD       ; AY register data port (128K)');
  lines.push(`TICKS_PER_ROW   equ ${ticksPerRow}`);
  lines.push(`ORDER_LENGTH    equ ${order.length}`);
  lines.push(`INSTRUMENT_COUNT equ ${instruments.length}`);
  lines.push('NOTE_NONE       equ $FF         ; row holds previous note');
  lines.push('NOTE_OFF        equ $FE         ; silence channel');
  lines.push('INST_NONE       equ $FF');
  lines.push('NO_NOISE        equ $FF');
  lines.push('VOL_ENVELOPE    equ $FF         ; use instrument envelope, not fixed volume');
  lines.push('ENV_LEN         equ 16          ; fixed envelope length');
  lines.push('');

  if (!library) {
    lines.push('; -----------------------------------------------------------------------------');
    lines.push('; Entry point');
    lines.push('; -----------------------------------------------------------------------------');
    lines.push('start:');
    lines.push('        call    music_init');
    lines.push('halt_loop:');
    lines.push('        halt                    ; wait for 50Hz vsync interrupt');
    lines.push('        call    music_tick');
    lines.push('        jr      halt_loop');
    lines.push('');
  }

  lines.push('; -----------------------------------------------------------------------------');
  lines.push('; AY Tone Period Table (12-bit periods, one word per note)');
  lines.push('; Index = octave*12 + semitone (C=0 .. B=11), octaves 0-7');
  lines.push('; -----------------------------------------------------------------------------');
  lines.push('period_table:');
  for (let octave = MIN_OCTAVE; octave <= MAX_OCTAVE; octave++) {
    const periods = NOTE_NAMES.map((n) => noteToPeriod(n, octave));
    lines.push(`        defw ${periods.join(',')}  ; octave ${octave}: ${NOTE_NAMES.join(',')}`);
  }
  lines.push('');

  lines.push('; -----------------------------------------------------------------------------');
  lines.push('; Instrument Volume Envelopes (16 steps of 0-15, one step per tick)');
  lines.push('; -----------------------------------------------------------------------------');
  const fitted = instruments.map((inst) => fitEnvelope(inst.volumeEnvelope, inst.loopStart));
  instruments.forEach((inst, i) => {
    lines.push(`instrument_${i}_env:  ; "${inst.name}"`);
    lines.push(`        defb ${fitted[i].steps.join(',')}`);
  });
  lines.push('');
  lines.push('instrument_env_table:');
  instruments.forEach((_, i) => lines.push(`        defw instrument_${i}_env`));
  lines.push('instrument_loop_table:');
  instruments.forEach((_, i) => lines.push(`        defb ${fitted[i].loop}`));
  lines.push('; noise period 0-31 for each instrument, $FF = no noise');
  lines.push('instrument_noise_table:');
  instruments.forEach((inst) => lines.push(`        defb ${hex(inst.useNoise ? inst.noisePeriod & 0x1f : NO_NOISE)}`));
  lines.push('');

  lines.push('; -----------------------------------------------------------------------------');
  lines.push('; Pattern Data');
  lines.push('; Each row: defb note, instrument, volume, effect, param (5 bytes)');
  lines.push('; note: 0-95 = note index into period_table, $FF = none, $FE = note off');
  lines.push('; volume: 0-15 = fixed volume, $FF = use instrument envelope');
  lines.push('; -----------------------------------------------------------------------------');
  patterns.forEach((pattern, pi) => {
    lines.push(`PATTERN_${pi}_ROWS equ ${pattern.rows}`);
    for (let ch = 0; ch < pattern.cells.length; ch++) {
      lines.push(`pattern_${pi}_ch${ch}:  ; "${pattern.name}" channel ${ch}`);
      for (let row = 0; row < pattern.rows; row++) {
        const cell = pattern.cells[ch][row];
        const note =
          cell.note === NOTE_OFF ? NOTE_OFF_BYTE : cell.note ? noteIndex(cell.note, cell.octave) : NOTE_NONE;
        // A note with no instrument chosen plays the first one, as in the preview.
        const inst = cell.instrument ?? (cell.note && cell.note !== NOTE_OFF ? 0 : INST_NONE);
        const vol = cell.volume ?? VOL_USE_ENVELOPE;
        const effectCode = { none: 0, arpeggio: 1, slide_up: 2, slide_down: 3 }[cell.effect];
        lines.push(`        defb ${hex(note)},${hex(inst)},${hex(vol)},${hex(effectCode)},${hex(cell.effectParam)}  ; row ${row}`);
      }
    }
    lines.push('');
  });

  lines.push('channel_table_ptrs:');
  lines.push('        defw pattern_ch0_table,pattern_ch1_table,pattern_ch2_table');
  lines.push('pattern_ch0_table:');
  patterns.forEach((_, pi) => lines.push(`        defw pattern_${pi}_ch0`));
  lines.push('pattern_ch1_table:');
  patterns.forEach((_, pi) => lines.push(`        defw pattern_${pi}_ch1`));
  lines.push('pattern_ch2_table:');
  patterns.forEach((_, pi) => lines.push(`        defw pattern_${pi}_ch2`));
  lines.push('pattern_rows_table:');
  patterns.forEach((_, pi) => lines.push(`        defb PATTERN_${pi}_ROWS`));
  lines.push('');

  lines.push('; -----------------------------------------------------------------------------');
  lines.push('; Order Table (sequence of pattern indices)');
  lines.push('; -----------------------------------------------------------------------------');
  lines.push('order_table:');
  lines.push(`        defb ${order.join(',')}`);
  lines.push('');

  lines.push(PLAYER);

  if (!library) {
    lines.push('        end     start');
    lines.push('');
  }

  const content = lines.join('\n');
  return library ? prefixLabels(content.split('\n'), fileName, LIBRARY_API).join('\n') : content;
}

export function exportMusicASM(params: MusicExportParams): boolean {
  const content = buildMusicASM(params);
  const blob = new Blob([content], { type: 'text/plain' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `${params.fileName}${params.library ? '_lib' : ''}.asm`;
  a.click();
  URL.revokeObjectURL(url);

  return true;
}
