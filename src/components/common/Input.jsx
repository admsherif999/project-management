
function Input({
    label,
    type = "text",
    placeholder,
    name,
    icon: Icon,
    value,
    onChange,
    onBlur,
}) {
    return (
        <div className="flex flex-col gap-2">
            <label
                htmlFor={name}
                className="text-[10px] font-semibold uppercase tracking-wider text-secondary"
            >
                {label}
            </label>

            <div className="relative">
                {Icon && (
                    <Icon
                        className="absolute left-3 top-1/2 -translate-y-1/2 text-secondary"
                        size={16}
                    />
                )}

                <input
                    id={name}
                    name={name}
                    type={type}
                    placeholder={placeholder}
                    value={value ?? ""}
                    onChange={onChange}
                    onBlur={onBlur}
                    className="w-full rounded-md border border-border bg-input py-2.5 pl-10 pr-3 text-xs text-text placeholder:text-muted outline-none transition focus:border-primary"
                />
            </div>
        </div>
    );
}

export default Input;
