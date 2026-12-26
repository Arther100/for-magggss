/* Vijay's birthday letter. Opens on the main page from 31 Dec 2026, 00:00 (her phone's clock),
   and only with the PIN. The text is locked (AES-GCM, key from the PIN) so it can't be read in the public code. */
window.LETTER = {
  opens: '2026-12-31',
  sealed: { iter: 250000, salt: 'TDOrrzC6YYHYZJtiucIitA==', iv: 'coIRZlrckEzlsUnJ',
    data: 'scwvabc+rBQeCl/Ju6v9cfLtHiYZxty+C06tcHFR1XkDhwqXqprlBz3G6Jn9tfTeJX0WkZdr+Og4RvJ3aVhkZaZEmuyZE5bmbeFbUw5d0/51zPtqlbwyzzE54DmvK3cukdjCNFZnpMa2sNPRyxKImHf50PpC8xo/VTQooH+xdVCDyg8kOrgkkX80HajzJF06l7qNDiAgkgFA6mxTEqQhRqkQJIfZboAwo7T7AduamxfyuCsBL8H2yY+Dk1ubrVqZEOmqc45C7EdK5ZdfdRbpK9iqSQXdop+ltEAUYjqeZmSe5im7tcwqRRbw8iQUfdMOb2YUrvQ28AE2LuLpL4L5t5tX41JOmZpJ+x18AWkY9zDGUUSWM/r+ES/Bw3OTeMW8UD5VK5EBhRWcD1PajK6R4dz4+1wqbxONUa8/mLdba7J/PO2IpoA66tDIOvp9IM9++qTFZI4F0cI0L5bALkVG3vWjiqcmYzmfRToPmWO0l3dr3D5MjOZ4Nj6l2I5nozY45HVQtucUEeNUx3orAfND5DLJWKl7CODeDnAX427Q6HfBNGfr9uqUigohajRmDOoiktlXm4GO2yqvlV5QVZrUTdpb1odfZTioZa1ExkpiYwjmmKnfpeWaC+SxbdF3CyXuCT8btFYOgidtYbu9D1BfUn2CLBm3BzAl5V5Bydgm2NQioypcJ1DP/t8jMjSnbMRYgNU2spzJNR5I8vLwayzK8baHfXqL/siVGNpiIXp314GbLvYm+ilhTESMIMsdBF2wr6/Q7re40pQDBuazQ5qPP7yQekw/gebXg6u0bRy4+jBacepB0gJMhgSiT4EzCFL7PRL/awBfKIdV8a1t0nrvnulSYax2/KQPrUdGPNo+' }
};
