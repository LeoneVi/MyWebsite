---
title: CVE-2006-5276 Snort DCE/RPC Preprocessor Buffer
date: 2026-12-27
layout: article
---

![](holiday-snort.webp "center")

Merry Christmas! 

Last semester, I took a reverse engineering course taught by the offensive security expert Lurene Grenier.
For our final project,we were required to conduct in-depth research on a vulnerability that had been exploited in the past.

I worked on a team with three other students to investigate the Snort DCE/RPC Preprocessor Buffer Overflow (CVE-2006-5276). I wanted to write a blog 
post explaining the vulnerability in my own words and taking the reverse engineering process a little further.

## What happened?

Snort, an open-source 

## Environment setup

## Vulnerability Analysis
### The bug

```C

    // src/dynamic-preprocessors/dcerpc/smb_andx_decode.c
    static void ReassembleSMBWriteX(SMB_WRITEX_REQ *writeX, u_int8_t *smb_data)
    {
        SMB_WRITEX_REQ temp_writeX;
        unsigned int   smb_hdr_len = (u_int8_t *)writeX - _dcerpc_pkt->payload;
        unsigned int   writeX_len = smb_data - (u_int8_t *)writeX;
        ...
        memcpy (&temp_writeX, writeX, writeX_len); // <--- where it all goes wrong!
        ...
    }
 
```

### Using the bug to our advantage


## Reversing Snort!
### Thomas' Exploit

### Running Thomas' Exploit

### Changing the payload

## Results

