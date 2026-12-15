import { PagePlaceholder } from '../components/ui';

export function ExplorePage({ inApp }: { inApp: boolean }) {
  return (
    <div className={inApp ? '' : 'min-h-screen bg-[#F0F7FF] p-6'}>
      <PagePlaceholder title="Jelajah" />
    </div>
  );
}
