function Button ({
    children,
    variant = "primary",
    size = "md",
    className="",
    ...props
}) {
    const base = 
    "rounded-xl font-medium transition-all duration-300 focus:outline-none cursor-pointer";
    const variants = {
        primary:
        "bg-slate-900 text-white hover:bg-slate-800",
        secondary:
        "bg-white border border-slate-300 text-slate-900 hover:bg-slate-100",
        outline:
        "border border-slate-900 text-slate-900 hover:bg-slate-900 hover:text-white",
        danger:
        "bg-red-500 text-white hover:bg-red-600"
    };
    const sizes= {
        sm: "px-3 py-2 text-sm",
        md: "px-5 py-2.5",
        lg: "px-6 py-3 text-lg",

    };
    return (
        <button
        className={`${base} ${variants[variant]} ${sizes[size]} ${className}`}
        {...props}
        >
            {children}
        </button>
    );
}
export default Button;