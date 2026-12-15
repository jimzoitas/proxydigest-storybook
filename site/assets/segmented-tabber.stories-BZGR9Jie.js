import{j as a}from"./iframe-BsAl6Sa_.js";import{c as m,b as g,a as w,S as y}from"./tabber-Bbd5eylw.js";import{T as x,a as h,b as f}from"./tabber-story-Cy4Fm_MU.js";import{B as k}from"./box-DSrWunat.js";import{B as S}from"./book-open-rThKk7sJ.js";import"./preload-helper-PPVm8Dsz.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./icon-BG3IyeT9.js";import"./circle-alert-DZxMWjp2.js";import"./createLucideIcon-EFLhlGgX.js";import"./triangle-alert-Xng7pcr2.js";import"./indicator-cTGK9osh.js";import"./TabsList-C9qaEZyr.js";import"./useControlled-rr0lp921.js";import"./useIsoLayoutEffect-M-4Wpauv.js";import"./useRenderElement-gHkvd7fG.js";import"./CompositeList-D8hnLZk9.js";import"./useCompositeListItem-BZXHJN1L.js";import"./reason-parts-DqKsdC5t.js";import"./owner-CvMgaIeV.js";import"./useBaseUiId-0TWKCUhR.js";import"./CompositeRoot-Bo9Uj5Z1.js";import"./isElementDisabled-CwHw_lZC.js";import"./composite-DrRmP47D.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./useButton-x1zgUIn0.js";import"./formatErrorMessage-ChoxhDD1.js";import"./DirectionContext-DV8-hmN6.js";import"./useCompositeItem-DZw9fRZB.js";import"./inertValue-BuS5X-bJ.js";import"./useOpenChangeComplete-DtN4XdSP.js";import"./index-CzcO0qz7.js";import"./index-B9TONg8Z.js";import"./useAnimationFrame-gSJXAqu9.js";import"./useOnMount-DYUkjYsl.js";import"./useTransitionStatus-gHQJ3Dxh.js";/* empty css                     */import"./clipboard-list-BeQSA1LK.js";import"./info-DVBHBKqr.js";import"./tag-YoGdETaY.js";import"./sparkles-4KKxink3.js";import"./flask-conical-5Y_a8LHq.js";import"./package-Bz7vKE9z.js";import"./layout-grid-DaGNksEL.js";const{expect:e,fn:T,userEvent:n,within:v}=__STORYBOOK_MODULE_TEST__,ye={title:"Components/Navigation/Segmented Tabber",component:y,subcomponents:{SegmentedTabberList:w,SegmentedTabberTrigger:g,SegmentedTabberContent:m},tags:["autodocs"],parameters:{catalogueRuntime:"design-system",layout:"padded",docs:{description:{component:"Secondary section navigation within one shared container. Default uses 28px items, 1px container padding and a hairline border (32px overall at the default root size); Small uses 24px items (28px overall). Large preserves the former PillTabs geometry: 28px items, 14px text and a 36px container with 3px padding plus a 1px border per edge. Use Large to consolidate existing plain-string secondary navigation. Hover has a visible neutral fill; selection adds its own surface, boundary and subtle elevation while remaining quieter than Pill Tabber. Label width is reserved at the selected weight. Root supports controlled value/onValueChange or uncontrolled defaultValue; List supports automatic activation or activateOnFocus=false. Trigger accepts label, optional leadingIcon/count/countLabel, iconOnly, disabled and status. Name each List with aria-label or aria-labelledby and match trigger/panel values. Supply countLabel when the count adds useful accessible context. Error/caution require a translated statusLabel; the status is described to assistive technology and does not disable navigation. Icon-only tabs keep their label as their accessible name, replace the glyph for error/caution and omit counts. Numeric zero is visible. Arrow/Home/End keys move focus; Enter/Space activate manual tabs. Rings appear only during keyboard navigation. The playground controls the first tab; hosts own panel content, validation, translations and counts."}},controls:{include:["size","value","label","leadingIcon","iconOnly","showCounter","count","status","statusLabel","disabled","activateOnFocus"]}},args:{size:"default",value:"summary",label:"Summary",leadingIcon:!1,iconOnly:!1,showCounter:!1,count:0,status:"default",statusLabel:"This section needs attention",disabled:!1,activateOnFocus:!0,onValueChange:T()},argTypes:{size:{control:"inline-radio",options:["default","small","large"],description:"Default is 32px overall; Small is 28px. Large preserves the former PillTabs 36px container and 14px text. Selection survives size changes."},value:{control:"select",options:["summary","details","contribution","radar","label"],description:"Controlled selection in this local interactive fixture. Clicks and keyboard navigation update the local value."},label:{control:"text",description:"Trigger label for the first tab. Plain text reserves selected-weight width and names icon-only tabs."},leadingIcon:{control:"boolean",if:{arg:"iconOnly",truthy:!1},description:"Playground only: provide the first tab's optional leadingIcon. Other tabs keep their configured icons."},iconOnly:{control:"boolean",description:"First tab only. Its label remains the accessible name; counts are omitted."},showCounter:{control:"boolean",if:{arg:"iconOnly",truthy:!1},description:"Playground only: supply or omit the first tab's optional count."},count:{control:"text",if:{arg:"iconOnly",truthy:!1},description:"First tab count; numeric zero and host-formatted strings are supported."},status:{control:"inline-radio",options:["default","error","caution"],description:"First tab status. Error and caution keep selection independent and require statusLabel."},statusLabel:{control:"text",if:{arg:"status",neq:"default"},description:"Translated status description linked to the first tab through aria-describedby."},disabled:{control:"boolean",description:"Disables activation of the first tab; arrow-key focus keeps it discoverable."},activateOnFocus:{control:"boolean",description:"List behavior. False moves focus without changing the panel until Enter or Space."},onValueChange:{control:!1}},render:r=>a.jsx(x,{kind:"segmented",...r})},c={},s={render:()=>a.jsx(h,{kind:"segmented"})},d={render:()=>a.jsx(f,{kind:"segmented"})},p={args:{size:"large"},parameters:{docs:{description:{story:"Large uses 28px items, 14px text and a 36px container. Use it when consolidating the former PillTabs plain-string navigation. Use selectionEmphasis='strong' for higher contrast across the selected label, icon and count."}}}},l={render:()=>a.jsxs(y,{size:"large",selectionEmphasis:"strong",defaultValue:"workbench",children:[a.jsxs(w,{"aria-label":"Project areas",children:[a.jsx(g,{value:"workbench",label:"Workbench",leadingIcon:a.jsx(k,{}),count:2}),a.jsx(g,{value:"knowledge",label:"Knowledge",leadingIcon:a.jsx(S,{}),count:7})]}),a.jsx(m,{value:"workbench",children:"Project sections"}),a.jsx(m,{value:"knowledge",children:"Knowledge categories"})]}),play:async({canvasElement:r})=>{const t=v(r),o=t.getByRole("tab",{name:"Workbench"});await n.click(o),await n.keyboard("{ArrowRight}"),await e(t.getByRole("tab",{name:"Knowledge"})).toHaveAttribute("aria-selected","true"),await e(t.getByRole("tabpanel")).toHaveTextContent("Knowledge categories")}},u={render:()=>a.jsx(h,{kind:"segmented"}),play:async({canvasElement:r})=>{const t=v(r),o=t.getByRole("tab",{name:"Summary"});await n.click(o),await n.hover(o),await n.keyboard("{ArrowRight}"),await e(t.getByRole("tab",{name:"Details"})).toHaveFocus(),await e(t.getByRole("tabpanel")).toHaveTextContent("Details panel"),await n.keyboard("{ArrowRight}{ArrowRight}");const i=t.getByRole("tab",{name:"Unavailable"});await e(i).toHaveFocus(),await e(i).toHaveAttribute("aria-disabled","true"),await e(t.getByRole("tabpanel")).toHaveTextContent("Ingredient Contribution panel"),await n.keyboard("{ArrowRight}"),await e(t.getByRole("tab",{name:"Overview"})).toHaveFocus(),await e(t.getByRole("tabpanel")).toHaveTextContent("Overview panel"),await n.keyboard("{Home}"),await e(o).toHaveFocus(),await e(o).toHaveAttribute("aria-selected","true"),await e(i).toHaveAttribute("aria-selected","false")}},b={args:{activateOnFocus:!1},play:async({canvasElement:r})=>{const t=v(r),o=t.getByRole("tab",{name:"Summary"}),i=t.getByRole("tab",{name:"Details"});await n.click(o),await n.keyboard("{ArrowRight}"),await e(i).toHaveFocus(),await e(o).toHaveAttribute("aria-selected","true"),await n.keyboard("{Enter}"),await e(i).toHaveAttribute("aria-selected","true"),await e(t.getByRole("tabpanel")).toHaveTextContent("Details panel")}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:"{}",...c.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  render: () => <TabberStateSpecimen kind="segmented" />
}`,...s.parameters?.docs?.source},description:{story:"No authored play: all numbered anatomy targets coexist in the actual components.",...s.parameters?.docs?.description}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  render: () => <TabberSizeSpecimens kind="segmented" />
}`,...d.parameters?.docs?.source}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  args: {
    size: "large"
  },
  parameters: {
    docs: {
      description: {
        story: "Large uses 28px items, 14px text and a 36px container. Use it when consolidating the former PillTabs plain-string navigation. Use selectionEmphasis='strong' for higher contrast across the selected label, icon and count."
      }
    }
  }
}`,...p.parameters?.docs?.source}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  render: () => <SegmentedTabber size="large" selectionEmphasis="strong" defaultValue="workbench">
      <SegmentedTabberList aria-label="Project areas">
        <SegmentedTabberTrigger value="workbench" label="Workbench" leadingIcon={<Box />} count={2} />
        <SegmentedTabberTrigger value="knowledge" label="Knowledge" leadingIcon={<BookOpen />} count={7} />
      </SegmentedTabberList>
      <SegmentedTabberContent value="workbench">
        Project sections
      </SegmentedTabberContent>
      <SegmentedTabberContent value="knowledge">
        Knowledge categories
      </SegmentedTabberContent>
    </SegmentedTabber>,
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    const first = canvas.getByRole("tab", {
      name: "Workbench"
    });
    await userEvent.click(first);
    await userEvent.keyboard("{ArrowRight}");
    await expect(canvas.getByRole("tab", {
      name: "Knowledge"
    })).toHaveAttribute("aria-selected", "true");
    await expect(canvas.getByRole("tabpanel")).toHaveTextContent("Knowledge categories");
  }
}`,...l.parameters?.docs?.source},description:{story:"Use strong selection to distinguish a primary area from its sections.",...l.parameters?.docs?.description}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  render: () => <TabberStateSpecimen kind="segmented" />,
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    const first = canvas.getByRole("tab", {
      name: "Summary"
    });
    await userEvent.click(first);
    await userEvent.hover(first);
    await userEvent.keyboard("{ArrowRight}");
    await expect(canvas.getByRole("tab", {
      name: "Details"
    })).toHaveFocus();
    await expect(canvas.getByRole("tabpanel")).toHaveTextContent("Details panel");
    await userEvent.keyboard("{ArrowRight}{ArrowRight}");
    const unavailable = canvas.getByRole("tab", {
      name: "Unavailable"
    });
    await expect(unavailable).toHaveFocus();
    await expect(unavailable).toHaveAttribute("aria-disabled", "true");
    await expect(canvas.getByRole("tabpanel")).toHaveTextContent("Ingredient Contribution panel");
    await userEvent.keyboard("{ArrowRight}");
    await expect(canvas.getByRole("tab", {
      name: "Overview"
    })).toHaveFocus();
    await expect(canvas.getByRole("tabpanel")).toHaveTextContent("Overview panel");
    await userEvent.keyboard("{Home}");
    await expect(first).toHaveFocus();
    await expect(first).toHaveAttribute("aria-selected", "true");
    await expect(unavailable).toHaveAttribute("aria-selected", "false");
  }
}`,...u.parameters?.docs?.source}}};b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  args: {
    activateOnFocus: false
  },
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    const first = canvas.getByRole("tab", {
      name: "Summary"
    });
    const next = canvas.getByRole("tab", {
      name: "Details"
    });
    await userEvent.click(first);
    await userEvent.keyboard("{ArrowRight}");
    await expect(next).toHaveFocus();
    await expect(first).toHaveAttribute("aria-selected", "true");
    await userEvent.keyboard("{Enter}");
    await expect(next).toHaveAttribute("aria-selected", "true");
    await expect(canvas.getByRole("tabpanel")).toHaveTextContent("Details panel");
  }
}`,...b.parameters?.docs?.source}}};const he=["Playground","Anatomy","StatesAndSizes","Large","StrongProjectAreas","KeyboardNavigation","ManualActivation"];export{s as Anatomy,u as KeyboardNavigation,p as Large,b as ManualActivation,c as Playground,d as StatesAndSizes,l as StrongProjectAreas,he as __namedExportsOrder,ye as default};
