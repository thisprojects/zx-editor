; udg_viewer.asm
;
; Displays the 7x3-character UDG sprite from udg_7_x_3.asm centred on
; the ZX Spectrum screen (32x24 characters). Pixel and attribute bytes
; are written directly to screen memory — no ROM calls, works on 48K
; or 128K regardless of which ROM is active.
;
; Assemble:  pasmo --tapbas udg_viewer.asm udg_viewer.tap
; Run:       fuse --auto-load udg_viewer.tap

        org     $8000

        include "udg_7_x_3.asm"

; -----------------------------------------------------------------------------
; Layout: centre the SPRITE_WIDTH x SPRITE_HEIGHT sprite on the 32x24
; character screen.
; -----------------------------------------------------------------------------
SCREEN_COLS     equ 32
SCREEN_ROWS     equ 24
START_COL       equ (SCREEN_COLS - SPRITE_WIDTH) / 2   ; = 12
START_ROW       equ (SCREEN_ROWS - SPRITE_HEIGHT) / 2  ; = 10
END_COL         equ START_COL + SPRITE_WIDTH           ; = 19

; The sprite spans character rows START_ROW..START_ROW+2 (10-12), which
; fall entirely within screen "third" 1 ($4800-$4FFF). That keeps the
; pixel-address arithmetic simple: high byte = $48 + scan line, low byte
; = (row - 8) * 32 + column. Attribute memory is linear, so its address
; is just $5800 + row*32 + column = $5900 + (row - 8)*32 + column — the
; same low byte with a different high byte ($59).
PIXEL_BASE      equ $48
ATTR_BASE       equ $59
ROW_OFFSET      equ START_ROW - 8

start:
        ; Red border = code is running
        ld      a, 2
        out     (254), a

        ld      ix, sprite_udg_data     ; IX -> next character's pixel data
        di                              ; the ROM's interrupt routine needs IY
        ld      iy, sprite_attr_data    ; IY -> next character's attribute byte
        ld      d, ROW_OFFSET           ; D = row within third (2..4)
        ld      e, START_COL            ; E = character column (12..18)
        ld      b, SPRITE_CHARS         ; 21 characters to draw

draw_loop:
        push    bc

        ; Low byte of address = (row within third) * 32 + column.
        ; Shared by the pixel rows (high byte $48+Y) and the attribute
        ; byte (high byte $59) — see comment above.
        ld      a, d
        add     a, a
        add     a, a
        add     a, a
        add     a, a
        add     a, a            ; A = D * 32
        add     a, e
        ld      c, a            ; C = low byte (constant for this character)

        ; Stamp the 8 scan lines of this character into screen memory
        ld      b, 8
        ld      h, PIXEL_BASE
draw_scan:
        ld      l, c
        ld      a, (ix)
        ld      (hl), a
        inc     ix
        inc     h               ; advance to next scan line
        djnz    draw_scan

        ; Write this character's attribute byte
        ld      h, ATTR_BASE
        ld      l, c
        ld      a, (iy)
        ld      (hl), a
        inc     iy

        ; Move to next character position; wrap column back at END_COL
        inc     e
        ld      a, e
        cp      END_COL
        jr      nz, next_char
        ld      e, START_COL
        inc     d
next_char:
        pop     bc
        djnz    draw_loop

        ; White border = display ready
        ld      a, 7
        out     (254), a

        ld      iy, $5C3A               ; give the ROM its IY back
        ei

halt_loop:
        halt
        jr      halt_loop

        end     start
