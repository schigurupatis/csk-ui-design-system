import { Button, makeStyles, tokens } from '@fluentui/react-components';

const useStyles = makeStyles({
  customBtn: {
    fontWeight: '600',
    borderRadius: '8px', 
    padding: '8px 16px',
    // Example using Fluent design tokens
    border: `1px solid ${tokens.colorNeutralStroke1}`,
  },
});

export const CskButton = ({ label, primary }: { label: string; primary?: boolean }) => {
  const styles = useStyles();

  return (
    <Button 
      className={styles.customBtn} 
      appearance={primary ? 'primary' : 'secondary'}
    >
      {label}
    </Button>
  );
};