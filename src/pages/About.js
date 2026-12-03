function About(props)
{
    return (
        <div className="wrap">
            <h1>{props.about.title}</h1>
            <p>{props.about.description}</p>

        </div>
    );
}
export default About;