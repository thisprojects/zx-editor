; scene_viewer.asm
;
; Loads a 6912-byte .scr file (exported by the ZX Spectrum Scene Editor)
; and copies it into screen memory ($4000-$5AFF), displaying it full-screen.
;
; Assemble:  pasmo --tapbas scene_viewer.asm scene_viewer.tap
; Run:       fuse --auto-load scene_viewer.tap

        org     $8000

start:
        ld      hl, screen_data
        ld      de, $4000       ; display file ($4000-$57FF)
        ld      bc, 6144
        ldir
        ld      hl, screen_data + 6144
        ld      de, $5800       ; attribute file ($5800-$5AFF)
        ld      bc, 768
        ldir

halt_loop:
        halt
        jr      halt_loop

screen_data:
        incbin  "screen.scr"

        end     start
