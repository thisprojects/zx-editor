; level_viewer.asm
;
; Shows the screens of a level from the Level Editor. Press any key for the
; next one. It draws straight to screen memory, so no ROM routines are used.
;
; Assemble:  pasmo --tapbas level_viewer.asm level_viewer.tap
; Run:       fuse --auto-load level_viewer.tap

        org     $8000
        include "cave_level.asm"        ; rename to match your export

start:
        xor     a                       ; black border
        out     (254), a
                                        ; A = 0, the first screen
show_screen:
        ld      (current_screen), a
        call    clear_screen
        ld      a, (current_screen)
        call    load_screen             ; from the exported file
        call    wait_for_key

        ld      a, (current_screen)
        inc     a
        cp      SCREEN_COUNT            ; from the exported file
        jr      c, show_screen
        xor     a                       ; back to the first
        jr      show_screen

; The level routines skip empty tiles, so the last screen has to be wiped.
clear_screen:
        ld      hl, $4000
        ld      de, $4001
        ld      bc, 6143
        ld      (hl), 0
        ldir                            ; pixels
        ld      hl, $5800
        ld      de, $5801
        ld      bc, 767
        ld      (hl), $07               ; white ink on black paper
        ldir                            ; colours
        ret

; Waits until no key is down, then until one is pressed.
wait_for_key:
        halt
        call    any_key
        jr      nz, wait_for_key
wait_press:
        halt
        call    any_key
        jr      z, wait_press
        ret

; NZ if a key is down. Modifies AF.
any_key:
        xor     a                       ; all eight half rows at once
        in      a, ($FE)
        cpl
        and     $1F
        ret

current_screen:
        defb    0

        end     start
