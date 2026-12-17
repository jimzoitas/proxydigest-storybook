import{j as b}from"./iframe-jv1RVk8K.js";import{b as g,a as y,T as w,P as h}from"./tabber-DNM0ghD7.js";import{T as f,a as v,b as x}from"./tabber-story-37Q6UiAp.js";import"./preload-helper-PPVm8Dsz.js";import"./tabs-rail-BfVu4BaG.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./icon-1M9FgNp-.js";import"./circle-alert-B11fZlpK.js";import"./createLucideIcon-SHkVSDFP.js";import"./triangle-alert-DYKue4eH.js";import"./indicator-D7khsgRy.js";import"./tooltip-5U1JUXwA.js";import"./tokens-BZQlh9Nq.js";import"./floating-BNEmHnI0.js";import"./TooltipProvider-BhbiXCNk.js";import"./ReactStore-ByQkorxl.js";import"./index-DG1BBOdK.js";import"./index-Cnpv8x0v.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-gfPtZQHB.js";import"./useIsoLayoutEffect-Cazu_NCG.js";import"./useRenderElement-DVMNZezY.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-KgqoZp0S.js";import"./with-selector-C76Ia1_3.js";import"./FloatingRootStore-C5CzSI4B.js";import"./useOpenChangeComplete-CFXWJB2c.js";import"./useAnimationFrame-B5nNrgfE.js";import"./useOnMount-DjQ6ytR7.js";import"./useTimeout-Bymt7yvz.js";import"./useTransitionStatus-D1cWgm0N.js";import"./store-BLT_I0fS.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-CviKAiOV.js";import"./useBaseUiId-CqqwLf6j.js";import"./safePolygon-DJ2vt9Sh.js";import"./useFocus-xMVWv-4d.js";import"./usePopupHandleStore-lVGm9yZ5.js";import"./FloatingPortalLite-BZ_Go5Fm.js";import"./usePositioner-CeAlwALz.js";import"./DirectionContext-CJ8f5_-p.js";import"./TabsList-D1UKelyX.js";import"./useControlled-C8426euX.js";import"./CompositeList-RZDLmW8H.js";import"./useCompositeListItem-BEaXB2um.js";import"./CompositeRoot-eTL7F2So.js";import"./isElementDisabled-CwHw_lZC.js";import"./composite-DrRmP47D.js";import"./useButton-BTNRpA-9.js";import"./useCompositeItem-BraL4gyK.js";import"./inertValue-Bs6y77Op.js";/* empty css                     */import"./clipboard-list-Bu5kRSjZ.js";import"./info-BrB9Nlyb.js";import"./tag-DXBG9-Ff.js";import"./sparkles-DlE8r566.js";import"./flask-conical-BhQbfNEs.js";import"./package-CEZ0EVlz.js";import"./layout-grid-BogHh5gz.js";const{expect:e,fn:R,userEvent:n,within:s}=__STORYBOOK_MODULE_TEST__,Pe={title:"Components/Navigation/Pill Tabber",component:h,subcomponents:{PillTabberList:w,PillTabberTrigger:y,PillTabberContent:g},tags:["autodocs"],parameters:{catalogueRuntime:"design-system",layout:"padded",docs:{description:{component:"Primary section navigation with separate filled tabs. Large uses a soft selected surface, 14px labels and 36px targets for primary page navigation. Default is 32px high and Small is 28px at the default root size. The selected label is reserved at semibold width in every state, preventing hover/selection shifts. Use Segmented Tabber for quieter secondary views. Root supports controlled value/onValueChange or uncontrolled defaultValue; List supports automatic activation or activateOnFocus=false. Trigger accepts label, optional leadingIcon/count/countLabel, iconOnly, disabled and status. Name each List with aria-label or aria-labelledby and match trigger/panel values. Supply countLabel when the count adds useful accessible context. Error/caution require a translated statusLabel; the status is described to assistive technology and does not disable navigation. Icon-only tabs keep their label as their accessible name, replace the glyph for error/caution and omit counts. Numeric zero is visible. Arrow/Home/End keys move focus; Enter/Space activate manual tabs. Rings appear only during keyboard navigation. The playground controls the first tab; hosts own panel content, validation, translations and counts."}},controls:{include:["size","value","label","leadingIcon","iconOnly","showCounter","count","status","statusLabel","disabled","activateOnFocus"]}},args:{size:"default",value:"concepts",label:"Concepts",leadingIcon:!0,iconOnly:!1,showCounter:!0,count:0,status:"default",statusLabel:"This section needs attention",disabled:!1,activateOnFocus:!0,onValueChange:R()},argTypes:{size:{control:"inline-radio",options:["default","small","large"],description:"Root size; selected state and labels survive size changes."},value:{control:"select",options:["concepts","recipes","finished-goods"],description:"Controlled selection in this local interactive fixture. Clicks and keyboard navigation update the local value."},label:{control:"text",description:"Trigger label for the first tab. Plain text reserves selected-weight width and names icon-only tabs."},leadingIcon:{control:"boolean",if:{arg:"iconOnly",truthy:!1},description:"Playground only: provide the first tab's optional leadingIcon. Other tabs keep their configured icons."},iconOnly:{control:"boolean",description:"First tab only. Its label remains the accessible name; counts are omitted."},showCounter:{control:"boolean",if:{arg:"iconOnly",truthy:!1},description:"Playground only: supply or omit the first tab's optional count."},count:{control:"text",if:{arg:"iconOnly",truthy:!1},description:"First tab count; numeric zero and host-formatted strings are supported."},status:{control:"inline-radio",options:["default","error","caution"],description:"First tab status. Error and caution keep selection independent and require statusLabel."},statusLabel:{control:"text",if:{arg:"status",neq:"default"},description:"Translated status description linked to the first tab through aria-describedby."},disabled:{control:"boolean",description:"Disables activation of the first tab; arrow-key focus keeps it discoverable."},activateOnFocus:{control:"boolean",description:"List behavior. False moves focus without changing the panel until Enter or Space."},onValueChange:{control:!1}},render:o=>b.jsx(f,{kind:"pill",...o})},c={},l={args:{size:"large",label:"Overview",iconOnly:!0},play:async({canvasElement:o})=>{const t=s(o).getByRole("tab",{name:"Overview"});await n.hover(t);const a=s(o.ownerDocument.body);await e(await a.findByRole("tooltip")).toHaveTextContent("Overview"),await n.unhover(t)}},p={args:{size:"large",count:11},play:async({canvasElement:o})=>{const t=s(o),a=t.getByText("11");await e(a).toHaveAttribute("data-variant","secondary"),await e(a).toHaveAttribute("data-appearance","subtle-selection"),await n.click(t.getByRole("tab",{name:"Recipes"})),await e(a).toBeVisible()}},r={render:()=>b.jsx(v,{kind:"pill"})},u={render:()=>b.jsx(x,{kind:"pill"})},d={render:()=>b.jsx(v,{kind:"pill"}),play:async({canvasElement:o})=>{const t=s(o),a=t.getByRole("tab",{name:"Concepts"});await n.click(a),await n.hover(a),await n.keyboard("{ArrowRight}"),await e(t.getByRole("tab",{name:"Recipes"})).toHaveFocus(),await e(t.getByRole("tabpanel")).toHaveTextContent("Recipes panel"),await n.keyboard("{ArrowRight}{ArrowRight}");const i=t.getByRole("tab",{name:"Unavailable"});await e(i).toHaveFocus(),await e(i).toHaveAttribute("aria-disabled","true"),await e(t.getByRole("tabpanel")).toHaveTextContent("Finished Goods panel"),await n.keyboard("{ArrowRight}"),await e(t.getByRole("tab",{name:"Overview"})).toHaveFocus(),await e(t.getByRole("tabpanel")).toHaveTextContent("Overview panel"),await n.keyboard("{Home}"),await e(a).toHaveFocus(),await e(a).toHaveAttribute("aria-selected","true"),await e(i).toHaveAttribute("aria-selected","false")}},m={args:{activateOnFocus:!1},play:async({canvasElement:o})=>{const t=s(o),a=t.getByRole("tab",{name:"Concepts"}),i=t.getByRole("tab",{name:"Recipes"});await n.click(a),await n.keyboard("{ArrowRight}"),await e(i).toHaveFocus(),await e(a).toHaveAttribute("aria-selected","true"),await n.keyboard("{Enter}"),await e(i).toHaveAttribute("aria-selected","true"),await e(t.getByRole("tabpanel")).toHaveTextContent("Recipes panel")}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:"{}",...c.parameters?.docs?.source}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  args: {
    size: "large",
    label: "Overview",
    iconOnly: true
  },
  play: async ({
    canvasElement
  }) => {
    const icon = within(canvasElement).getByRole("tab", {
      name: "Overview"
    });
    await userEvent.hover(icon);
    const page = within(canvasElement.ownerDocument.body);
    await expect(await page.findByRole("tooltip")).toHaveTextContent("Overview");
    await userEvent.unhover(icon);
  }
}`,...l.parameters?.docs?.source}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  args: {
    size: "large",
    count: 11
  },
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    const count = canvas.getByText("11");
    await expect(count).toHaveAttribute("data-variant", "secondary");
    await expect(count).toHaveAttribute("data-appearance", "subtle-selection");
    await userEvent.click(canvas.getByRole("tab", {
      name: "Recipes"
    }));
    await expect(count).toBeVisible();
  }
}`,...p.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  render: () => <TabberStateSpecimen kind="pill" />
}`,...r.parameters?.docs?.source},description:{story:"No authored play: all numbered anatomy targets coexist in the actual components.",...r.parameters?.docs?.description}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  render: () => <TabberSizeSpecimens kind="pill" />
}`,...u.parameters?.docs?.source}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  render: () => <TabberStateSpecimen kind="pill" />,
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    const first = canvas.getByRole("tab", {
      name: "Concepts"
    });
    await userEvent.click(first);
    await userEvent.hover(first);
    await userEvent.keyboard("{ArrowRight}");
    await expect(canvas.getByRole("tab", {
      name: "Recipes"
    })).toHaveFocus();
    await expect(canvas.getByRole("tabpanel")).toHaveTextContent("Recipes panel");
    await userEvent.keyboard("{ArrowRight}{ArrowRight}");
    const unavailable = canvas.getByRole("tab", {
      name: "Unavailable"
    });
    await expect(unavailable).toHaveFocus();
    await expect(unavailable).toHaveAttribute("aria-disabled", "true");
    await expect(canvas.getByRole("tabpanel")).toHaveTextContent("Finished Goods panel");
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
}`,...d.parameters?.docs?.source}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: {
    activateOnFocus: false
  },
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    const first = canvas.getByRole("tab", {
      name: "Concepts"
    });
    const next = canvas.getByRole("tab", {
      name: "Recipes"
    });
    await userEvent.click(first);
    await userEvent.keyboard("{ArrowRight}");
    await expect(next).toHaveFocus();
    await expect(first).toHaveAttribute("aria-selected", "true");
    await userEvent.keyboard("{Enter}");
    await expect(next).toHaveAttribute("aria-selected", "true");
    await expect(canvas.getByRole("tabpanel")).toHaveTextContent("Recipes panel");
  }
}`,...m.parameters?.docs?.source}}};const ze=["Playground","PageIconHint","PageSelection","Anatomy","StatesAndSizes","KeyboardNavigation","ManualActivation"];export{r as Anatomy,d as KeyboardNavigation,m as ManualActivation,l as PageIconHint,p as PageSelection,c as Playground,u as StatesAndSizes,ze as __namedExportsOrder,Pe as default};
