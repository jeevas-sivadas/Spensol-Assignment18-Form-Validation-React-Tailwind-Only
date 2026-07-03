import RegistrationForm from "./components/RegistrationForm";
import ValidationCard from "./components/ValidationCard";

function App() {
    return (
        <main className="min-h-screen bg-gray-100 py-10 px-4">
            <div className="max-w-7xl mx-auto">
                <h1 className="text-4xl font-bold text-center text-blue-600 mb-10">
                    React Form Validation
                </h1>

                <div className="grid gap-8 md:grid-cols-2">
                    <ValidationCard
                        title="HTML Validation"
                        description="Uses built-in browser validation."
                    >
                        <RegistrationForm type="html" />
                    </ValidationCard>

                    <ValidationCard
                        title="State Validation"
                        description="Uses useState for validation."
                    >
                        <RegistrationForm type="state" />
                    </ValidationCard>

                    <ValidationCard
                        title="Ref Validation"
                        description="Uses useRef for validation."
                    >
                        <RegistrationForm type="ref" />
                    </ValidationCard>

                    <ValidationCard
                        title="Action Validation"
                        description="Uses useActionState for validation."
                    >
                        <RegistrationForm type="action" />
                    </ValidationCard>
                </div>
            </div>
        </main>
    );
}

export default App;