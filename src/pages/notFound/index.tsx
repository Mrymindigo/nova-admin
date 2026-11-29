import { RoutePath } from '../../types/Enums/RoutePath';
import { useTranslation } from '../../utils/services/useTranslation';
import { Page, Card, Code, Title, Message, BackLink } from './Style';

const NotFoundPage = () => {
    const { t } = useTranslation();

    return (
        <Page>
            <Card>
                <Code aria-hidden="true">404</Code>
                <Title>{t.notFound.title}</Title>
                <Message>{t.notFound.message}</Message>
                <BackLink to={RoutePath.Products}>{t.notFound.back}</BackLink>
            </Card>
        </Page>
    );
};

export default NotFoundPage;