import{j as a}from"./iframe-CSwKCiWt.js";import{b,a as g,T as w,S as y}from"./tabber-YBUV0G4p.js";import{T as x,a as h,b as f}from"./tabber-story-D0go8FM7.js";import{B as T}from"./box-Bpaa2dra.js";import{B as k}from"./book-open-Dy6a8Vfb.js";import"./preload-helper-PPVm8Dsz.js";import"./tabs-rail-Bi20JC_P.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./icon-CpchCUtW.js";import"./circle-alert-CxKPjn-q.js";import"./createLucideIcon-BZC9mEID.js";import"./triangle-alert-CxKx-nmI.js";import"./indicator-CJ1-Ac1k.js";import"./tooltip-PNlyn2lv.js";import"./tokens-BZQlh9Nq.js";import"./floating-BNEmHnI0.js";import"./TooltipProvider-Dz88gdsC.js";import"./ReactStore-D0Jn7Jj9.js";import"./index-DH6ral8c.js";import"./index-DkKPD0Qc.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-Bq_EJ1Po.js";import"./useIsoLayoutEffect-B70VYaf3.js";import"./useRenderElement-kaOlvAuP.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-zl6JG1AP.js";import"./with-selector-21yrGHp_.js";import"./FloatingRootStore-DD-hDvLi.js";import"./useOpenChangeComplete-D_4hoioE.js";import"./useAnimationFrame-B7hURQGq.js";import"./useOnMount-CcmD3yUM.js";import"./useTimeout-BnTMAoa1.js";import"./useTransitionStatus-6lOLz1jz.js";import"./store-B4TRBeOG.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-DL5quo_L.js";import"./useBaseUiId-DqpV9yvE.js";import"./safePolygon-Ce55h_tB.js";import"./useFocus-Ccisrb92.js";import"./usePopupHandleStore-DeBamNjF.js";import"./FloatingPortalLite-C9n4Y8ae.js";import"./usePositioner-BU9IMmTE.js";import"./DirectionContext-DQIb4_vh.js";import"./TabsList-DFLfkGgK.js";import"./useControlled-DEupQxzl.js";import"./CompositeList-BVnyWW1g.js";import"./useCompositeListItem-BOwaGrVS.js";import"./CompositeRoot-Psgk_Xdj.js";import"./isElementDisabled-CwHw_lZC.js";import"./composite-DrRmP47D.js";import"./useButton-Dt-HHOtk.js";import"./useCompositeItem-CtTfvE4F.js";import"./inertValue-DppvVQVl.js";/* empty css                     */import"./clipboard-list-BDacWeDD.js";import"./info-BkiaqBTo.js";import"./tag-DmlYnZiC.js";import"./sparkles-vf9hsBJT.js";import"./flask-conical-BGTJLSVu.js";import"./package-Dck1MjJL.js";import"./layout-grid-CEmLVFuo.js";const{expect:e,fn:S,userEvent:n,within:v}=__STORYBOOK_MODULE_TEST__,Ie={title:"Components/Navigation/Segmented Tabber",component:y,subcomponents:{SegmentedTabberList:w,SegmentedTabberTrigger:g,SegmentedTabberContent:b},tags:["autodocs"],parameters:{catalogueRuntime:"design-system",layout:"padded",docs:{description:{component:"Secondary section navigation within one shared container. Default uses 28px items, 1px container padding and a hairline border (32px overall at the default root size); Small uses 24px items (28px overall). Large preserves the former PillTabs geometry: 28px items, 14px text and a 36px container with 3px padding plus a 1px border per edge. Use Large to consolidate existing plain-string secondary navigation. Hover has a visible neutral fill; selection adds its own surface, boundary and subtle elevation while remaining quieter than Pill Tabber. Label width is reserved at the selected weight. Root supports controlled value/onValueChange or uncontrolled defaultValue; List supports automatic activation or activateOnFocus=false. Trigger accepts label, optional leadingIcon/count/countLabel, iconOnly, disabled and status. Name each List with aria-label or aria-labelledby and match trigger/panel values. Supply countLabel when the count adds useful accessible context. Error/caution require a translated statusLabel; the status is described to assistive technology and does not disable navigation. Icon-only tabs keep their label as their accessible name, replace the glyph for error/caution and omit counts. Numeric zero is visible. Arrow/Home/End keys move focus; Enter/Space activate manual tabs. Rings appear only during keyboard navigation. The playground controls the first tab; hosts own panel content, validation, translations and counts."}},controls:{include:["size","value","label","leadingIcon","iconOnly","showCounter","count","status","statusLabel","disabled","activateOnFocus"]}},args:{size:"default",value:"summary",label:"Summary",leadingIcon:!1,iconOnly:!1,showCounter:!1,count:0,status:"default",statusLabel:"This section needs attention",disabled:!1,activateOnFocus:!0,onValueChange:S()},argTypes:{size:{control:"inline-radio",options:["default","small","large"],description:"Default is 32px overall; Small is 28px. Large preserves the former PillTabs 36px container and 14px text. Selection survives size changes."},value:{control:"select",options:["summary","details","contribution","radar","label"],description:"Controlled selection in this local interactive fixture. Clicks and keyboard navigation update the local value."},label:{control:"text",description:"Trigger label for the first tab. Plain text reserves selected-weight width and names icon-only tabs."},leadingIcon:{control:"boolean",if:{arg:"iconOnly",truthy:!1},description:"Playground only: provide the first tab's optional leadingIcon. Other tabs keep their configured icons."},iconOnly:{control:"boolean",description:"First tab only. Its label remains the accessible name; counts are omitted."},showCounter:{control:"boolean",if:{arg:"iconOnly",truthy:!1},description:"Playground only: supply or omit the first tab's optional count."},count:{control:"text",if:{arg:"iconOnly",truthy:!1},description:"First tab count; numeric zero and host-formatted strings are supported."},status:{control:"inline-radio",options:["default","error","caution"],description:"First tab status. Error and caution keep selection independent and require statusLabel."},statusLabel:{control:"text",if:{arg:"status",neq:"default"},description:"Translated status description linked to the first tab through aria-describedby."},disabled:{control:"boolean",description:"Disables activation of the first tab; arrow-key focus keeps it discoverable."},activateOnFocus:{control:"boolean",description:"List behavior. False moves focus without changing the panel until Enter or Space."},onValueChange:{control:!1}},render:r=>a.jsx(x,{kind:"segmented",...r})},c={},s={render:()=>a.jsx(h,{kind:"segmented"})},d={render:()=>a.jsx(f,{kind:"segmented"})},p={args:{size:"large"},parameters:{docs:{description:{story:"Large uses 28px items, 14px text and a 36px container. Use it when consolidating the former PillTabs plain-string navigation. Use selectionEmphasis='strong' for higher contrast across the selected label, icon and count."}}}},l={render:()=>a.jsxs(y,{size:"large",selectionEmphasis:"strong",defaultValue:"workbench",children:[a.jsxs(w,{"aria-label":"Project areas",children:[a.jsx(g,{value:"workbench",label:"Workbench",leadingIcon:a.jsx(T,{}),count:2}),a.jsx(g,{value:"knowledge",label:"Knowledge",leadingIcon:a.jsx(k,{}),count:7})]}),a.jsx(b,{value:"workbench",children:"Project sections"}),a.jsx(b,{value:"knowledge",children:"Knowledge categories"})]}),play:async({canvasElement:r})=>{const t=v(r),o=t.getByRole("tab",{name:"Workbench"});await n.click(o),await n.keyboard("{ArrowRight}"),await e(t.getByRole("tab",{name:"Knowledge"})).toHaveAttribute("aria-selected","true"),await e(t.getByRole("tabpanel")).toHaveTextContent("Knowledge categories")}},m={render:()=>a.jsx(h,{kind:"segmented"}),play:async({canvasElement:r})=>{const t=v(r),o=t.getByRole("tab",{name:"Summary"});await n.click(o),await n.hover(o),await n.keyboard("{ArrowRight}"),await e(t.getByRole("tab",{name:"Details"})).toHaveFocus(),await e(t.getByRole("tabpanel")).toHaveTextContent("Details panel"),await n.keyboard("{ArrowRight}{ArrowRight}");const i=t.getByRole("tab",{name:"Unavailable"});await e(i).toHaveFocus(),await e(i).toHaveAttribute("aria-disabled","true"),await e(t.getByRole("tabpanel")).toHaveTextContent("Ingredient Contribution panel"),await n.keyboard("{ArrowRight}"),await e(t.getByRole("tab",{name:"Overview"})).toHaveFocus(),await e(t.getByRole("tabpanel")).toHaveTextContent("Overview panel"),await n.keyboard("{Home}"),await e(o).toHaveFocus(),await e(o).toHaveAttribute("aria-selected","true"),await e(i).toHaveAttribute("aria-selected","false")}},u={args:{activateOnFocus:!1},play:async({canvasElement:r})=>{const t=v(r),o=t.getByRole("tab",{name:"Summary"}),i=t.getByRole("tab",{name:"Details"});await n.click(o),await n.keyboard("{ArrowRight}"),await e(i).toHaveFocus(),await e(o).toHaveAttribute("aria-selected","true"),await n.keyboard("{Enter}"),await e(i).toHaveAttribute("aria-selected","true"),await e(t.getByRole("tabpanel")).toHaveTextContent("Details panel")}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:"{}",...c.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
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
}`,...l.parameters?.docs?.source},description:{story:"Use strong selection to distinguish a primary area from its sections.",...l.parameters?.docs?.description}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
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
}`,...m.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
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
}`,...u.parameters?.docs?.source}}};const De=["Playground","Anatomy","StatesAndSizes","Large","StrongProjectAreas","KeyboardNavigation","ManualActivation"];export{s as Anatomy,m as KeyboardNavigation,p as Large,u as ManualActivation,c as Playground,d as StatesAndSizes,l as StrongProjectAreas,De as __namedExportsOrder,Ie as default};
