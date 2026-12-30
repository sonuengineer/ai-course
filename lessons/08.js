export default {
  title: 'Sharding',
  parts: [
    {
      title: 'Kis column se baantein',
      problem: '40,000 orders ko 4 hisson mein baantna hai. Ek seller itna bada hai ki aadhe orders usi ke hain.',
      runs: [
        { id: 'bySeller', label: 'seller_id se', tone: 'bad' },
        { id: 'byCustomer', label: 'customer_id se', tone: 'good' },
      ],
      diff: `
- const shard = order.seller_id % 4;
+ const shard = order.customer_id % 4;`,
      why: 'Bade seller ke saare orders ek hi shard mein chale gaye. Aisi key chuno jisme koi ek value bahut badi na ho.',
      ask: 'Mere app ko sharding chahiye?',
      answer: 'Shayad nahi. Pehle index, bada server, cache aur replica try karo. Sharding aakhri kadam hai, kyunki baad mein key badalna bahut mushkil hai.',
    },
    {
      title: 'Dhundhna kitna mehnga',
      problem: 'Customer 42 ko "mere orders" dekhna hai. Har dot ek shard hai.',
      runs: [
        { id: 'findBad', label: 'order id se baanta', tone: 'bad' },
        { id: 'findGood', label: 'customer_id se baanta', tone: 'good' },
      ],
      diff: `
- for (const shard of allShards) await shard.query('... customer_id = 42');
+ await shards[42 % 4].query('... customer_id = 42');`,
      why: 'Key wahi rakho jisse sabse zyada dhundha jata hai. Tab ek hi shard se kaam ho jata hai.',
      ask: 'customer_id se baanta, ab seller ko apne orders chahiye?',
      answer: 'Tab sab shards se poochna padega. Har key kisi ek sawaal ko tez aur doosre ko slow karti hai. Isiliye chunav mushkil hai.',
    },
  ],
};
