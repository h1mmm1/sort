# merge-sorted

Merges three sorted integer arrays into one ascending array without any sort function.

- `collection_1`, `collection_2`: sorted ascending
- `collection_3`: sorted descending


## Setup

    npm install

## Run the code

    npm start

## Run the unit tests

    npm test

## Approach

ใช้ pointer 3 ตัว i,j อยู่ใน collection_1,collection_2 ที่เรียงจากน้อยไปมากเลยเริ่ม index 0
ส่วน k อยู่ใน collection_3 ที่เรียงจากมากไปน้อย เลยเริ่มindex collection_3.lenth-1
ใช้เวลา O(n) โดย n คือจำนวนตัวเลขรวมทั้งหมด