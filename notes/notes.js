// dekho react ka kaam hai state maanage karna aur usko update karna
// jaise ki aap button click karte ho to uske baad aapko us button ke text ko change karna hai to aap state ka use karoge
// aur usko update karne ke liye aap setState ka use karoge
// jaise ki aap button click karte ho to aap setState ka use karoge aur uske baad aapko us button ke text ko change karna hai to aap state ka use karoge
// aur usko update karne ke liye aap setState ka use karoge 

// lekin issi mein state manage mein sabse badi problem hoti hai props drilling ki
// jsimein humein data agar grand parent se child component mein pass karna hota hai to humein har ek level par props ke through data ko pass karna padta hai

// jsika ek solution humne dekha tha useContext API ka use karke hum data ko directly grand parent se child component mein pass kar sakte hain bina props drilling ke

// lekin useContext API ka use karne ke baad bhi humein ek problem hoti hai ki agar humare paas bahut saare states hain to humein har ek state ke liye alag alag context create karna padta hai
// aur agar humare paas bahut saare states hain to humein bahut saare contexts create karna padta hai jo ki thoda sa messy ho jata hai

// isliye humein redux use karte hai 

// toh props drilling se bachne ke liye toh humne useContext Api padha toh hai 
// lekin useContext API ka use karne ke baad bhi humein ek problem hoti hai ki agar humare paas bahut saare states hain to humein har ek state ke liye alag alag context create karna padta hai
// for eg :useContext ,postContext,commentContext,likeContext etc. toh humein har ek state ke liye alag alag context create karna padta hai jo ki thoda sa messy ho jata hai

// isliye humein redux use karte hai jismein hum ek single store create karte hai jismein hum apne saare states ko manage kar sakte hain aur usko update kar sakte hain

// redux working architecture mein hum ek single store create karte hain jismein hum apne saare states ko manage kar sakte hain aur usko update kar sakte hain

// take a axample in hinglish :

// socho ki aap ek social media app bana rahe ho jismein aapko user ke data ko manage karna hai, post ke data ko manage karna hai, comment ke data ko manage karna hai, like ke data ko manage karna hai etc. toh aapko har ek state ke liye alag alag context create karna padta hai jo ki thoda sa messy ho jata hai

// lekin agar aap redux ka use karte ho toh aap ek single store create karte ho jismein aap apne saare states ko manage kar sakte hain aur usko update kar sakte hain

// STORE MATLAB EK MAAL HAI JISMEIN ALAG ALAG DUKAAN HAI JAISE SABKI KI KHANE KI DAWA KI SAADI AND ELECTRONICS TAAKI CUSTROMER HI JAHAG HI JAAYE USKA KAAM HO JAAYE SAARA 

