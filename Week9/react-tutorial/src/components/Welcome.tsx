type WelcomeProps = {
    name: string;
    age: number; // Optional prop
};

export default function Welcome({ name, age }: WelcomeProps) {
    return (
        <div>
            <h2>Welcome, {name}!</h2>
            <p>You are {age} years old.</p>
        </div>
    );
}

