; ============================================================
; MR SOFT SPRITE DEMO - ZX Spectrum 48K
; ============================================================
; Assemble with: pasmo --tapbas mr_soft_demo.asm mr_soft_demo.tap
;
; Sprite: 16x24 pixels (2x3 chars), 5 animation frames
; Pre-shifted data: 8 pixel shifts (0-7)
; Mask format: interleaved (mask byte, sprite byte per pixel column)
;
; The sprite bounces left <-> right across the middle of the screen.
; Animation frames advance every 8 pixels of movement.
;
; Screen Y is fixed at character row 8 (vertical middle band).
; The sprite occupies screen char rows 8, 9, 10.
;
; ZX Spectrum screen address layout used here (all in middle third):
;   Pixel addr = 0x4800 + scan(0-7)*0x100 + char_row_offset + col
;   char row 8:  offset = 0x00  (row_in_third=0)
;   char row 9:  offset = 0x20  (row_in_third=1)
;   char row 10: offset = 0x40  (row_in_third=2)
;
; Attribute addresses:
;   row 8:  0x5900 + col
;   row 9:  0x5920 + col
;   row 10: 0x5940 + col
; ============================================================

        org     $8000

; -------------------------------------------------------
; Entry point (called by BASIC: RANDOMIZE USR 32768)
; -------------------------------------------------------
START:
        ld      a, 0
        out     ($FE), a        ; Black border

        call    CLS
        call    SET_ATTRS

        ; Initialise state
        ld      a, 232
        ld      (sprite_x), a   ; Start near right edge
        ld      a, $FF
        ld      (sprite_dir), a ; Direction: $FF = -1 = moving left
        xor     a
        ld      (sprite_frame), a
        ld      (frame_tick), a

; -------------------------------------------------------
; MAIN LOOP  (runs forever, halts for 50Hz vsync)
; -------------------------------------------------------
MAIN_LOOP:
        halt                    ; Wait for interrupt (frame sync)

        call    ERASE_SPRITE

        ; Move sprite
        ld      a, (sprite_x)
        ld      b, a
        ld      a, (sprite_dir)
        add     a, b            ; new_x = x + dir
        ld      (sprite_x), a

        ; Boundary check: right edge (x > 232)
        cp      233
        jr      nc, BOUNCE_RIGHT

        ; Boundary check: left edge (x < 8)
        cp      8
        jr      c,  BOUNCE_LEFT
        jr      ADVANCE_FRAME

BOUNCE_RIGHT:
        ld      a, 232
        ld      (sprite_x), a
        ld      a, $FF          ; dir = -1
        ld      (sprite_dir), a
        jr      ADVANCE_FRAME

BOUNCE_LEFT:
        ld      a, 8
        ld      (sprite_x), a
        ld      a, 1            ; dir = +1
        ld      (sprite_dir), a

ADVANCE_FRAME:
        ; Advance animation frame every 8 movement steps
        ld      a, (frame_tick)
        inc     a
        and     $07             ; mod 8
        ld      (frame_tick), a
        jr      nz, DO_DRAW

        ld      a, (sprite_frame)
        inc     a
        cp      mr_soft_frame_count               ; from the exported file
        jr      c, SAVE_FRAME
        xor     a
SAVE_FRAME:
        ld      (sprite_frame), a

DO_DRAW:
        call    DRAW_SPRITE
        jr      MAIN_LOOP

; -------------------------------------------------------
; CLS  -  zero all pixel RAM ($4000-$57FF)
; -------------------------------------------------------
CLS:
        ld      hl, $4000
        ld      de, $4001
        ld      bc, $17FF
        ld      (hl), 0
        ldir
        ret

; -------------------------------------------------------
; SET_ATTRS  -  white paper / black ink across full screen
; -------------------------------------------------------
SET_ATTRS:
        ld      hl, $5800
        ld      de, $5801
        ld      bc, $02FF
        ld      (hl), $38       ; white paper, black ink
        ldir
        ret

; -------------------------------------------------------
; ERASE_SPRITE
; Clears up to 3 character columns across sprite char rows 8-10.
; Shift1-7 sprites spill into a 3rd char column, so always erase 3.
; -------------------------------------------------------
ERASE_SPRITE:
        ld      a, (sprite_x)
        rrca
        rrca
        rrca
        and     $1F             ; A = char column

        ; Erase 3 char cols across screen char rows 8, 9, 10
        ld      c, a            ; C = first char col

        ; -- Char row 8 (base $4800 + scan*$100 + col) --
        ld      b, 8            ; 8 scan lines
        ld      d, $48
ER_ROW8:
        ld      h, d
        ld      l, c
        ld      (hl), 0
        inc     l
        ld      (hl), 0
        inc     l
        ld      (hl), 0
        inc     d               ; next scan line: +$100
        djnz    ER_ROW8

        ; -- Char row 9 (base $4820 + scan*$100 + col) --
        ld      b, 8
        ld      d, $48
        ld      a, $20
        add     a, c            ; base low byte = $20 + col
        ld      e, a
ER_ROW9:
        ld      h, d
        ld      l, e
        ld      (hl), 0
        inc     l
        ld      (hl), 0
        inc     l
        ld      (hl), 0
        inc     d
        djnz    ER_ROW9

        ; -- Char row 10 (base $4840 + scan*$100 + col) --
        ld      b, 8
        ld      d, $48
        ld      a, $40
        add     a, c
        ld      e, a
ER_ROW10:
        ld      h, d
        ld      l, e
        ld      (hl), 0
        inc     l
        ld      (hl), 0
        inc     l
        ld      (hl), 0
        inc     d
        djnz    ER_ROW10

        ; -- Clear attributes for those 3 char cols x 3 char rows --
        ld      hl, $5900
        ld      a, l
        add     a, c
        ld      l, a
        ld      (hl), $38
        inc     l
        ld      (hl), $38
        inc     l
        ld      (hl), $38

        ld      hl, $5920
        ld      a, l
        add     a, c
        ld      l, a
        ld      (hl), $38
        inc     l
        ld      (hl), $38
        inc     l
        ld      (hl), $38

        ld      hl, $5940
        ld      a, l
        add     a, c
        ld      l, a
        ld      (hl), $38
        inc     l
        ld      (hl), $38
        inc     l
        ld      (hl), $38

        ret

; -------------------------------------------------------
; DRAW_SPRITE
; Draws the current animation frame at sprite_x (pixel coords).
; Fixed Y = character row 8 on screen.
; -------------------------------------------------------
DRAW_SPRITE:
        ; Decompose pixel X into char column and sub-pixel shift
        ld      a, (sprite_x)
        ld      b, a
        rrca
        rrca
        rrca
        and     $1F
        ld      (draw_col), a   ; char column 0-31

        ld      a, b
        and     $07
        ld      (draw_shift), a ; pixel shift 0-7

        ; -------------------------------------------------
        ; Resolve pointer: mr_soft_frameN_shifts[shift]
        ; Frame shift tables are contiguous: each table is
        ; 8 x defw = 16 bytes. Table for frame N starts at
        ; mr_soft_frame0_shifts + N*16.
        ; -------------------------------------------------
        ld      a, (sprite_frame)
        ld      l, a
        ld      h, 0
        add     hl, hl          ; *2
        add     hl, hl          ; *4
        add     hl, hl          ; *8
        add     hl, hl          ; *16
        ld      de, mr_soft_frame0_shifts
        add     hl, de          ; HL = base of frame's shifts table

        ; Index by pixel shift (*2 for defw)
        ld      a, (draw_shift)
        ld      e, a
        ld      d, 0
        add     hl, de
        add     hl, de          ; HL += shift * 2

        ; Dereference to get sprite data pointer -> IX
        ld      e, (hl)
        inc     hl
        ld      d, (hl)
        push    de
        pop     ix              ; IX = pointer to sprite data block

        ; -------------------------------------------------
        ; Dispatch to shift0 or shiftN blitter
        ; -------------------------------------------------
        ld      a, (draw_shift)
        or      a
        jr      z,  DRAW_S0

        ; --- ShiftN blitter (shift 1-7) ---
        ; Data layout: col0 section (24 quads = 96 bytes), col1 section (24 quads)
        ; Each quad: [mask_colA, spr_colA, mask_colB, spr_colB]
        ; col0 section writes screen cols: draw_col, draw_col+1
        ; col1 section writes screen cols: draw_col+1, draw_col+2

        ld      a, (draw_col)
        ld      c, a            ; C = first screen col

        ; Draw col0 section — IX advances 96 bytes naturally, landing at col1 section
        call    BLIT_QUAD_SECTION

        ; Draw col1 section (starts one char col to the right)
        inc     c
        call    BLIT_QUAD_SECTION
        ret

DRAW_S0:
        ; --- Shift0 blitter ---
        ; Data layout: col0 section (24 pairs = 48 bytes), col1 section (24 pairs)
        ; Each pair: [mask, sprite]

        ld      a, (draw_col)
        ld      c, a

        ; Draw col0 section — IX advances 48 bytes naturally, landing at col1 section
        call    BLIT_PAIR_SECTION

        ; Draw col1 section (one char col to the right)
        inc     c
        call    BLIT_PAIR_SECTION
        ret

; -------------------------------------------------------
; BLIT_PAIR_SECTION
; Blits 24 scan lines (3 char rows x 8) of mask/sprite pairs
; from IX into a single screen character column C.
;
; Entry: IX = sprite data pointer (pairs: mask, sprite)
;        C  = screen char column to write
; IX advances by 48 bytes (24 pairs).
; Trashes: A, B, D, E, H, L
; -------------------------------------------------------
BLIT_PAIR_SECTION:
        ; -- Char row 8: base $4800+col, scan lines 0-7 --
        ld      d, $48          ; high byte of screen addr (scan 0)
        ld      b, 8
BPS_R8:
        ld      h, d
        ld      l, c
        ld      a, (ix+0)       ; mask
        and     (hl)
        or      (ix+1)          ; sprite
        ld      (hl), a
        inc     d               ; +$100 to next scan line
        inc     ix
        inc     ix
        djnz    BPS_R8

        ; -- Char row 9: base $4820+col --
        ld      d, $48
        ld      a, $20
        add     a, c
        ld      e, a            ; E = $20 + col (low byte offset)
        ld      b, 8
BPS_R9:
        ld      h, d
        ld      l, e
        ld      a, (ix+0)
        and     (hl)
        or      (ix+1)
        ld      (hl), a
        inc     d
        inc     ix
        inc     ix
        djnz    BPS_R9

        ; -- Char row 10: base $4840+col --
        ld      d, $48
        ld      a, $40
        add     a, c
        ld      e, a
        ld      b, 8
BPS_R10:
        ld      h, d
        ld      l, e
        ld      a, (ix+0)
        and     (hl)
        or      (ix+1)
        ld      (hl), a
        inc     d
        inc     ix
        inc     ix
        djnz    BPS_R10

        ret

; -------------------------------------------------------
; BLIT_QUAD_SECTION
; Blits 24 scan lines (3 char rows x 8) of mask/sprite quads
; from IX into TWO consecutive screen char columns C and C+1.
;
; Entry: IX = sprite data pointer (quads: m0,s0,m1,s1)
;        C  = first screen char column to write
; IX advances by 96 bytes (24 quads).
; Trashes: A, B, D, E, H, L
; -------------------------------------------------------
BLIT_QUAD_SECTION:
        ; -- Char row 8 --
        ld      d, $48
        ld      b, 8
BQS_R8:
        ld      h, d
        ld      l, c
        ld      a, (ix+0)       ; mask for col
        and     (hl)
        or      (ix+1)          ; sprite for col
        ld      (hl), a
        inc     l               ; next char col
        ld      a, (ix+2)       ; mask for col+1
        and     (hl)
        or      (ix+3)          ; sprite for col+1
        ld      (hl), a
        inc     d               ; +$100 next scan line
        inc     ix
        inc     ix
        inc     ix
        inc     ix
        djnz    BQS_R8

        ; -- Char row 9 --
        ld      d, $48
        ld      a, $20
        add     a, c
        ld      e, a
        ld      b, 8
BQS_R9:
        ld      h, d
        ld      l, e
        ld      a, (ix+0)
        and     (hl)
        or      (ix+1)
        ld      (hl), a
        inc     l
        ld      a, (ix+2)
        and     (hl)
        or      (ix+3)
        ld      (hl), a
        inc     d
        inc     ix
        inc     ix
        inc     ix
        inc     ix
        djnz    BQS_R9

        ; -- Char row 10 --
        ld      d, $48
        ld      a, $40
        add     a, c
        ld      e, a
        ld      b, 8
BQS_R10:
        ld      h, d
        ld      l, e
        ld      a, (ix+0)
        and     (hl)
        or      (ix+1)
        ld      (hl), a
        inc     l
        ld      a, (ix+2)
        and     (hl)
        or      (ix+3)
        ld      (hl), a
        inc     d
        inc     ix
        inc     ix
        inc     ix
        inc     ix
        djnz    BQS_R10

        ret

; -------------------------------------------------------
; VARIABLES  (in RAM, above code)
; -------------------------------------------------------
sprite_x:       defb 232
sprite_dir:     defb $FF
sprite_frame:   defb 0
frame_tick:     defb 0
draw_col:       defb 0
draw_shift:     defb 0

; -------------------------------------------------------
; SPRITE DATA (included from the exported file)
; -------------------------------------------------------
        include "mr_soft_sprite.asm"

        end     START
