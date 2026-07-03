export default function ValidationCard({
    title,
    description,
    children,
}) {
    return (
        <section className="bg-white rounded-xl shadow-lg border border-gray-200 p-6 hover:shadow-xl transition-shadow duration-300">
            <header className="mb-5">
                <h2 className="text-2xl font-semibold text-gray-800">
                    {title}
                </h2>

                <p className="mt-2 text-gray-600 text-sm">
                    {description}
                </p>
            </header>

            <div>{children}</div>
        </section>
    );
}