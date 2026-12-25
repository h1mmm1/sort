export function merge(
  collection_1: number[],
  collection_2: number[],
  collection_3: number[]
): number[] {
  const ans: number[] = [];
  let i=0;
  let j=0;
  let k=collection_3.length-1;
  let x=collection_1.length+collection_2.length+collection_3.length;
  while (x--) {
    const a = i < collection_1.length ? collection_1[i] : Infinity;
    const b = j < collection_2.length ? collection_2[j] : Infinity;
    const c = k >= 0 ? collection_3[k] : Infinity;

    if(a <= b && a <= c) {
      ans.push(a);
      i++;
    }
    else if(b <= c) {
      ans.push(b);
      j++;
    }
    else{
      ans.push(c);
      k--;
    }
  }

  return ans;
}