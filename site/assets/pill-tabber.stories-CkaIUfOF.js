import{j as d}from"./iframe-s0aXOyGa.js";import{b as v,a as g,T as y,P as w}from"./tabber-CYiAlC0M.js";import{T as h,a as m,b as f}from"./tabber-story-CK6pkPqI.js";import"./preload-helper-PPVm8Dsz.js";import"./tabs-rail-7IGNODiO.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./icon-CdS8yRwg.js";import"./circle-alert-BxPGDlAf.js";import"./createLucideIcon-CNdy6lwZ.js";import"./triangle-alert-CS4FQ4nA.js";import"./indicator-By3dR3mb.js";import"./TabsList-CHzFMZ-n.js";import"./useControlled-Cq0C4lvv.js";import"./useIsoLayoutEffect-D8bKmNwY.js";import"./useRenderElement-eKtv2XOk.js";import"./CompositeList-MNlTAJnD.js";import"./useCompositeListItem-CRbieUFt.js";import"./reason-parts-7M7vSnFK.js";import"./owner-CvMgaIeV.js";import"./useBaseUiId-cydhWesF.js";import"./CompositeRoot-Cat3ugpq.js";import"./isElementDisabled-CwHw_lZC.js";import"./composite-DrRmP47D.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./useButton-X21k1q-e.js";import"./formatErrorMessage-ChoxhDD1.js";import"./DirectionContext-Cds2vXuv.js";import"./useCompositeItem-C0D9ga51.js";import"./inertValue-DGsSJVuq.js";import"./useOpenChangeComplete-_KfR50d9.js";import"./index-DXvvVb4M.js";import"./index-7AsDh9KP.js";import"./useAnimationFrame-2YZ3o4py.js";import"./useOnMount-FUZjrhRB.js";import"./useTransitionStatus-Cq59CUAE.js";/* empty css                     */import"./clipboard-list-QNpdbI2_.js";import"./info-D_WKOZRI.js";import"./tag-dMFaUtYO.js";import"./sparkles-CQ9VIKLu.js";import"./flask-conical-CbqnaEpC.js";import"./package-Clj_Vhu-.js";import"./layout-grid-DJf9FZrl.js";const{expect:e,fn:x,userEvent:n,within:b}=__STORYBOOK_MODULE_TEST__,me={title:"Components/Navigation/Pill Tabber",component:w,subcomponents:{PillTabberList:y,PillTabberTrigger:g,PillTabberContent:v},tags:["autodocs"],parameters:{catalogueRuntime:"design-system",layout:"padded",docs:{description:{component:"Primary section navigation with separate filled tabs. Large uses a soft selected surface, 14px labels and 36px targets for primary page navigation. Default is 32px high and Small is 28px at the default root size. The selected label is reserved at semibold width in every state, preventing hover/selection shifts. Use Segmented Tabber for quieter secondary views. Root supports controlled value/onValueChange or uncontrolled defaultValue; List supports automatic activation or activateOnFocus=false. Trigger accepts label, optional leadingIcon/count/countLabel, iconOnly, disabled and status. Name each List with aria-label or aria-labelledby and match trigger/panel values. Supply countLabel when the count adds useful accessible context. Error/caution require a translated statusLabel; the status is described to assistive technology and does not disable navigation. Icon-only tabs keep their label as their accessible name, replace the glyph for error/caution and omit counts. Numeric zero is visible. Arrow/Home/End keys move focus; Enter/Space activate manual tabs. Rings appear only during keyboard navigation. The playground controls the first tab; hosts own panel content, validation, translations and counts."}},controls:{include:["size","value","label","leadingIcon","iconOnly","showCounter","count","status","statusLabel","disabled","activateOnFocus"]}},args:{size:"default",value:"concepts",label:"Concepts",leadingIcon:!0,iconOnly:!1,showCounter:!0,count:0,status:"default",statusLabel:"This section needs attention",disabled:!1,activateOnFocus:!0,onValueChange:x()},argTypes:{size:{control:"inline-radio",options:["default","small","large"],description:"Root size; selected state and labels survive size changes."},value:{control:"select",options:["concepts","recipes","finished-goods"],description:"Controlled selection in this local interactive fixture. Clicks and keyboard navigation update the local value."},label:{control:"text",description:"Trigger label for the first tab. Plain text reserves selected-weight width and names icon-only tabs."},leadingIcon:{control:"boolean",if:{arg:"iconOnly",truthy:!1},description:"Playground only: provide the first tab's optional leadingIcon. Other tabs keep their configured icons."},iconOnly:{control:"boolean",description:"First tab only. Its label remains the accessible name; counts are omitted."},showCounter:{control:"boolean",if:{arg:"iconOnly",truthy:!1},description:"Playground only: supply or omit the first tab's optional count."},count:{control:"text",if:{arg:"iconOnly",truthy:!1},description:"First tab count; numeric zero and host-formatted strings are supported."},status:{control:"inline-radio",options:["default","error","caution"],description:"First tab status. Error and caution keep selection independent and require statusLabel."},statusLabel:{control:"text",if:{arg:"status",neq:"default"},description:"Translated status description linked to the first tab through aria-describedby."},disabled:{control:"boolean",description:"Disables activation of the first tab; arrow-key focus keeps it discoverable."},activateOnFocus:{control:"boolean",description:"List behavior. False moves focus without changing the panel until Enter or Space."},onValueChange:{control:!1}},render:o=>d.jsx(h,{kind:"pill",...o})},s={},c={args:{size:"large",count:11},play:async({canvasElement:o})=>{const t=b(o),a=t.getByText("11");await e(a).toHaveAttribute("data-variant","secondary"),await e(a).toHaveAttribute("data-appearance","subtle-selection"),await n.click(t.getByRole("tab",{name:"Recipes"})),await e(a).toBeVisible()}},r={render:()=>d.jsx(m,{kind:"pill"})},l={render:()=>d.jsx(f,{kind:"pill"})},p={render:()=>d.jsx(m,{kind:"pill"}),play:async({canvasElement:o})=>{const t=b(o),a=t.getByRole("tab",{name:"Concepts"});await n.click(a),await n.hover(a),await n.keyboard("{ArrowRight}"),await e(t.getByRole("tab",{name:"Recipes"})).toHaveFocus(),await e(t.getByRole("tabpanel")).toHaveTextContent("Recipes panel"),await n.keyboard("{ArrowRight}{ArrowRight}");const i=t.getByRole("tab",{name:"Unavailable"});await e(i).toHaveFocus(),await e(i).toHaveAttribute("aria-disabled","true"),await e(t.getByRole("tabpanel")).toHaveTextContent("Finished Goods panel"),await n.keyboard("{ArrowRight}"),await e(t.getByRole("tab",{name:"Overview"})).toHaveFocus(),await e(t.getByRole("tabpanel")).toHaveTextContent("Overview panel"),await n.keyboard("{Home}"),await e(a).toHaveFocus(),await e(a).toHaveAttribute("aria-selected","true"),await e(i).toHaveAttribute("aria-selected","false")}},u={args:{activateOnFocus:!1},play:async({canvasElement:o})=>{const t=b(o),a=t.getByRole("tab",{name:"Concepts"}),i=t.getByRole("tab",{name:"Recipes"});await n.click(a),await n.keyboard("{ArrowRight}"),await e(i).toHaveFocus(),await e(a).toHaveAttribute("aria-selected","true"),await n.keyboard("{Enter}"),await e(i).toHaveAttribute("aria-selected","true"),await e(t.getByRole("tabpanel")).toHaveTextContent("Recipes panel")}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:"{}",...s.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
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
}`,...c.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  render: () => <TabberStateSpecimen kind="pill" />
}`,...r.parameters?.docs?.source},description:{story:"No authored play: all numbered anatomy targets coexist in the actual components.",...r.parameters?.docs?.description}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  render: () => <TabberSizeSpecimens kind="pill" />
}`,...l.parameters?.docs?.source}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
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
}`,...p.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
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
}`,...u.parameters?.docs?.source}}};const ve=["Playground","PageSelection","Anatomy","StatesAndSizes","KeyboardNavigation","ManualActivation"];export{r as Anatomy,p as KeyboardNavigation,u as ManualActivation,c as PageSelection,s as Playground,l as StatesAndSizes,ve as __namedExportsOrder,me as default};
