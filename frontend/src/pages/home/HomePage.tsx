import React from 'react';
import { Card } from '../../components/cards/Card';
import { ToastDemo } from '../../components/feedback/ToastDemo';
import { DialogDemo } from '../../components/dialogs/DialogDemo';
import { TabsDemo } from '../../components/tabs/TabsDemo';
import { DataTableDemo } from '../../components/tables/DataTableDemo';
import { ComboboxDemo } from '../../components/forms/ComboboxDemo';
import { AccordionDemo } from '../../components/accordions/AccordionDemo';
import { WizardDemo } from '../../components/wizard/WizardDemo';
import { BreadcrumbsDemo } from '../../components/breadcrumbs/BreadcrumbsDemo';
import { OverlayDemo } from '../../components/overlays/OverlayDemo';
import { StatesDemo } from '../../components/states/StatesDemo';
import { FileUploaderDemo } from '../../components/upload/FileUploaderDemo';
import { DrawerDemo } from '../../components/drawers/DrawerDemo';
import { MenusDemo } from '../../components/menus/MenusDemo';
import { DateTimeDemo } from '../../components/datetime/DateTimeDemo';
import { TagsDemo } from '../../components/tags/TagsDemo';
import { CodeBlockDemo } from '../../components/code/CodeBlockDemo';
import { ImageGalleryDemo } from '../../components/gallery/ImageGalleryDemo';
import { ProgressDemo } from '../../components/progress/ProgressDemo';
import { SliderDemo } from '../../components/sliders/SliderDemo';
import { ActivityFeedDemo } from '../../components/activity/ActivityFeedDemo';
import { SegmentedControlDemo } from '../../components/segmented/SegmentedControlDemo';
import { EventCardsDemo } from '../../components/events/EventCardsDemo';
import { RichTextEditorDemo } from '../../components/editor/RichTextEditorDemo';
import { CalendarDemo } from '../../components/calendar/CalendarDemo';
import { TreeViewDemo } from '../../components/tree/TreeViewDemo';
import { SplitPaneDemo } from '../../components/layout/SplitPaneDemo';
import { CarouselDemo } from '../../components/carousel/CarouselDemo';
import { EngagementDemo } from '../../components/engagement/EngagementDemo';
import { CommentThreadDemo } from '../../components/comments/CommentThreadDemo';

export function HomePage() {
  return (
    <section className="page page-home py-4" id="home">
      <div className="hero bg-primary text-white rounded-4 p-4 mb-4">
        <h1>Portable Boilerplate</h1>
        <p className="lead">React + TypeScript + Bootstrap 5 starter for web and Capacitor mobile apps.</p>
      </div>
      <div className="row gy-4" id="features">
        <div className="col-12 col-lg-6">
          <Card title="Modular architecture" description="Shared general styles and separate desktop/mobile layouts with clean components." />
        </div>
        <div className="col-12 col-lg-6">
          <Card title="Responsive UI" description="Built with Bootstrap and custom CSS for desktop and mobile experiences." />
        </div>
      </div>
      <ToastDemo />
      <DialogDemo />
      <TabsDemo />
      <DataTableDemo />
      <ComboboxDemo />
      <AccordionDemo />
      <WizardDemo />
      <BreadcrumbsDemo />
      <OverlayDemo />
      <StatesDemo />
      <FileUploaderDemo />
      <DrawerDemo />
      <MenusDemo />
      <DateTimeDemo />
      <TagsDemo />
      <CodeBlockDemo />
      <ImageGalleryDemo />
      <ProgressDemo />
      <SliderDemo />
      <ActivityFeedDemo />
      <SegmentedControlDemo />
      <EventCardsDemo />
      <RichTextEditorDemo />
      <CalendarDemo />
      <TreeViewDemo />
      <SplitPaneDemo />
      <CarouselDemo />
      <EngagementDemo />
      <CommentThreadDemo />
    </section>
  );
}
