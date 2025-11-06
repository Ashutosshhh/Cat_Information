What do props help us accomplish?
ans: makes a component more reusable

How do you pass a prop into a component?
ans: <MyAwsome title="hello" />

Can I pass a custom prop (e.g. blahblahblah={true}) to a native DOM element? (e.g.

) Why or why not?
ans :  no you cant pass prop to native dom element beacuse the jsx we use to describe the native dom element will be turned into real dom elements by react and  a real dom element expect you to give the property which they are entitled to specifried in html


How do I receive props in a component? 
 ans : function Navbar(props) { 
    return (

... ) 
}
What data type is props when the component receives it?
ans : an object