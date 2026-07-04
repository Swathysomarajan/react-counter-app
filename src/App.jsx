import { useState, useRef, useEffect } from "react";
export default function App() { 
	const [count, setCount] = useState(0); 
// TODO 1: Create a ref `prevRef` with useRef() to store the previous count. 
	const prevRef= useRef(null);
// TODO 2: Use useEffect (dependency [count]) to set prevRef.current = count. 
// Because effects run AFTER render, prevRef.current will still hold the value from the previous render while the component renders. 
	useEffect(()=>{prevRef.current=count},[count]);
return ( 
	<div style={styles.card}> 
	<p style={styles.line}>Now: <strong>{count}</strong></p> 
	<p style={styles.line}>Previous: <strong>{prevRef.current}</strong></p> 
	<button style={styles.btn} onClick={() => setCount(count + 1)}>+1</button> 
	</div> 
	); 
} 

const styles = { 
	card: { fontFamily: "system-ui", maxWidth: 300, margin: "40px auto", padding: 24, borderRadius: 16, textAlign: "center", boxShadow: "0 4px 20px rgba(0,0,0,.08)" }, 
	line: { fontSize: 18, color: "#333", margin: "6px 0" }, 
	btn: { marginTop: 10, padding: "8px 18px", border: "none", borderRadius: 8, background: "#5352ed", color: "white", cursor: "pointer" } 
}; 
