import { Fragment } from "react";

export default function CombineContext(props) {
    const { components = [], children } = props;

    return (
        <Fragment>
            {components.reduceRight((acc, Component) => {
                return <Component>{acc}</Component>;
            }, children)}
        </Fragment>
    );
}
