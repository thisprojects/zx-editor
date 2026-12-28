; charset_viewer.asm
;
; Displays a custom ZX Spectrum character set from a .chr file.
; Characters are written directly to screen memory — no ROM calls,
; works on 48K or 128K regardless of which ROM is active.
;
; Assemble:  pasmo --tapbas charset_viewer.asm charset_viewer.tap
; Run:       fuse --auto-load charset_viewer.tap

        org     $8000

start:
        ; Red border = code is running
        ld      a, 2
        out     (254), a

        ; Copy .chr data into RAM buffer
        ld      hl, chr_data
        ld      de, chr_buf
        ld      bc, 768         ; 96 chars x 8 bytes
        ldir

        ; Clear pixel memory ($4000-$57FF = 6144 bytes)
        ld      hl, $4000
        ld      de, $4001
        ld      bc, $17FF
        ld      (hl), 0
        ldir

        ; Set all attributes to PAPER 7 (white), INK 0 (black) = $38
        ld      hl, $5800
        ld      de, $5801
        ld      bc, $02FF
        ld      (hl), $38
        ldir

        ; Draw 95 characters (ASCII 32-126) directly to screen memory.
        ;
        ; The Spectrum screen layout for character row R (0-7), column C (0-31),
        ; scan line Y (0-7) within the first screen third:
        ;   address = $4000 + Y*256 + R*32 + C
        ;
        ; Our 95 chars span rows 0-2 (32+32+31), all within the first third,
        ; so this simplified formula applies throughout.

        ld      ix, chr_buf     ; IX -> font data for current character
        ld      d, 0            ; D = character row (0, 1, 2)
        ld      e, 0            ; E = character column (0-31)
        ld      b, 95           ; 95 characters to draw

draw_loop:
        push    bc

        ; Low byte of screen address for this cell = D*32 + E
        ld      a, d
        add     a, a
        add     a, a
        add     a, a
        add     a, a
        add     a, a            ; A = D * 32
        add     a, e
        ld      c, a            ; C = base low byte (same for all 8 scan lines)

        ; Stamp all 8 scan lines of this character
        ld      b, 8
        ld      h, $40          ; high byte = $40 + scan line y
draw_scan:
        ld      l, c            ; low byte = D*32 + E
        ld      a, (ix)         ; font byte
        ld      (hl), a         ; write pixel row to screen
        inc     ix
        inc     h               ; advance to next scan line
        djnz    draw_scan

        ; Move to next character position; wrap column at 32
        inc     e
        ld      a, e
        cp      32
        jr      nz, next_char
        ld      e, 0
        inc     d
next_char:
        pop     bc
        djnz    draw_loop

        ; White border = display ready
        ld      a, 7
        out     (254), a

halt_loop:
        halt
        jr      halt_loop

; ── data ─────────────────────────────────────────────────────────────────────

chr_buf:
        defs    768             ; RAM workspace filled at startup by ldir

chr_data:
        incbin  "myfont.chr"    ; rename to match your exported .chr filename

        end     start
