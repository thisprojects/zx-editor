; tile_viewer.asm
;
; Prints a tile from the Tile Editor along the top and bottom of the screen,
; and once in the middle, using the routines in the exported file.
;
; Assemble:  pasmo --tapbas tile_viewer.asm tile_viewer.tap
; Run:       fuse --auto-load tile_viewer.tap

        org     $8000
        include "wall_tile.asm"         ; rename to match your export

; The upper screen is rows 0-21. These work for any tile size.
TILES_ACROSS    equ 32 / TILE_WIDTH
ROW_END         equ TILES_ACROSS * TILE_WIDTH   ; column after the last tile
BOTTOM_ROW      equ 22 - TILE_HEIGHT
MIDDLE_ROW      equ (22 - TILE_HEIGHT) / 2
MIDDLE_COL      equ (32 - TILE_WIDTH) / 2

start:
        ld      a, 1                    ; blue border
        out     (254), a
        call    $0DAF                   ; ROM: clear the screen
        ld      a, 2
        call    $1601                   ; ROM: print to the upper screen

        ld      c, 0                    ; C = column
next_tile:
        ld      b, 0                    ; B = row
        call    draw
        ld      b, BOTTOM_ROW
        call    draw
        ld      a, c
        add     a, TILE_WIDTH
        ld      c, a
        cp      ROW_END
        jr      c, next_tile

        ld      b, MIDDLE_ROW
        ld      c, MIDDLE_COL
        call    draw

halt_loop:
        halt
        jr      halt_loop

; Both routines keep B and C, so the position only has to be set once.
draw:
        call    print_tile              ; pixels
        jp      set_tile_attrs          ; colours

        end     start
