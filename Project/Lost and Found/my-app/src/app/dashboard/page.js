//use client means this component will run on the browser and not on the server
//we need this because we use cookies and handling clicks
"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
// Remove the first import line entirely, keep only this:
import styles from "./dashboard.module.css";

//We use export default function because this is the main component 
// of this File and we want to export it as the default export so that 
// we can import it in other files without using curly braces 
export default function Dashboard(){

//This will store logged in user's email
//use state is a hook that allows us to add state to our functional 
//components. We use it to store the email of the logged in user
//so that we can display it on dashboard and also use it for other purposes
//initially it is an empty string because we dont know the email of the user until
//we fetch it from the cookies in useEffect
const [userEmail, setUserEmail] = useState("");

//useRouter is a hook that allows us to programmatically navigate to 
//different pages in our application. we will use it to redirect 
//the user to login page if they are not logged in
const router = useRouter();

//useEffect is a hook that allows us to perform side effects in our 
//components. We will use it to check if the user is logged in by 
//checking the cookies. if the user is not logged in, we will redirect
//them to the login page. if they are logged in, we will set their email
//in the state so that we can display it on the dashboard
useEffect(() => {
    //We read cookies from browser to check if the user is logged in.
    // we look for a cookie named "userEmail"
    const cookies = document.cookie;

//check if our token cookie exists
//// document.cookie returns all cookies as a string like "token=xxx; 
// other=yyy"    
const tokenCookie= cookies.split("; "). // split into individual cookies
                   find(row => row.startsWith("token="))//find our cookie
                if (!tokenCookie){
                    // No token found - user is not logged in
                    // Redirect them back to signin page
                    router.push("/Signin");  
                return;
                  }
                
                //Get the email from local storage
                const email = localStorage.getItem("userEmail");
                if (email) {
                    setUserEmail(email);
                }
}, []) //empty dependency array means this effect runs only once 
       //on page count

       return (
        <div className={styles.container}>

      {/* Welcome Message at the top */}
      <div className={styles.welcomeSection}>
        <h1 className={styles.welcomeTitle}>
          Welcome Back!
        </h1>
        {/* Show user's email - we'll improve this to show name later */}
        <p className={styles.welcomeEmail}>{userEmail}</p>
        <p className={styles.welcomeSubtitle}>
          What would you like to do today?
        </p>
      </div>

      {/* Two rectangular boxes side by side */}
      <div className={styles.cardsContainer}>

        {/* Box 1: Lost Items */}
        <Link href="/dashboard/lost-items" className={styles.card}>
          <div className={styles.cardIcon}>🔍</div>
          <h2 className={styles.cardTitle}>Lost Items</h2>
          <p className={styles.cardDescription}>
            Lost something on campus? Report it here and we'll help you find it.
          </p>
          <div className={styles.cardButton}>Report Lost Item</div>
        </Link>

        {/* Box 2: Found Items */}
        <Link href="/dashboard/found-items" className={styles.card}>
          <div className={styles.cardIcon}>📦</div>
          <h2 className={styles.cardTitle}>Found Items</h2>
          <p className={styles.cardDescription}>
            Found something on campus? Report it here so the owner can claim it.
          </p>
          <div className={styles.cardButton}>Report Found Item</div>
        </Link>

      </div>

    </div>
  );
}


