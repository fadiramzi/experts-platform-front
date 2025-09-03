
export default function Hello(props)
{
    const name = props.name
    const age = props.age;
    return <p>Hello {name}!, you are {age} years old.</p>;
}