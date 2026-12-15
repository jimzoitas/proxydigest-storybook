import{j as d}from"./iframe-DqNC_tlw.js";import{b as m,a as v,T as g,P as y}from"./tabber-CEdjhScm.js";import{T as w,a as u,b as h}from"./tabber-story-pC-xXUsJ.js";import"./preload-helper-PPVm8Dsz.js";import"./tabs-rail-DEaGpNwY.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./icon-DwAK7OXd.js";import"./circle-alert-hbb1vvOr.js";import"./createLucideIcon-BppfebZd.js";import"./triangle-alert-RpoEdK4n.js";import"./indicator-C5r7ykGP.js";import"./TabsList-9WM_o-DJ.js";import"./useControlled-DDqVFbsE.js";import"./useIsoLayoutEffect-EzCssmyF.js";import"./useRenderElement-CcpAQ9aQ.js";import"./CompositeList-Cw-Q4duq.js";import"./useCompositeListItem-C6co_5Jl.js";import"./reason-parts-CM5T-c6A.js";import"./owner-CvMgaIeV.js";import"./useBaseUiId-CuZkhRxE.js";import"./CompositeRoot-BTuwWGOg.js";import"./isElementDisabled-CwHw_lZC.js";import"./composite-DrRmP47D.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./useButton-BWIwkOKy.js";import"./formatErrorMessage-ChoxhDD1.js";import"./DirectionContext-isFc8ise.js";import"./useCompositeItem-BvyR8hvO.js";import"./inertValue-HZvaOBeU.js";import"./useOpenChangeComplete-c0epT2Oe.js";import"./index-B4zIzd6z.js";import"./index-DkcQbpoe.js";import"./useAnimationFrame-BIUgbLzP.js";import"./useOnMount-BqYqLAen.js";import"./useTransitionStatus-BUYQvmnA.js";/* empty css                     */import"./clipboard-list-B10-T0CJ.js";import"./info-C8s2Bevl.js";import"./tag-B5MDcW2h.js";import"./sparkles-C8R-323X.js";import"./flask-conical-8naTRXxD.js";import"./package-VR4MhAWM.js";import"./layout-grid-QtUYCHTo.js";const{expect:e,fn:f,userEvent:a,within:b}=__STORYBOOK_MODULE_TEST__,be={title:"Components/Navigation/Pill Tabber",component:y,subcomponents:{PillTabberList:g,PillTabberTrigger:v,PillTabberContent:m},tags:["autodocs"],parameters:{catalogueRuntime:"design-system",layout:"padded",docs:{description:{component:"Primary section navigation with separate filled tabs. Large uses a soft selected surface, 14px labels and 36px targets for primary page navigation. Default is 32px high and Small is 28px at the default root size. The selected label is reserved at semibold width in every state, preventing hover/selection shifts. Use Segmented Tabber for quieter secondary views. Root supports controlled value/onValueChange or uncontrolled defaultValue; List supports automatic activation or activateOnFocus=false. Trigger accepts label, optional leadingIcon/count/countLabel, iconOnly, disabled and status. Name each List with aria-label or aria-labelledby and match trigger/panel values. Supply countLabel when the count adds useful accessible context. Error/caution require a translated statusLabel; the status is described to assistive technology and does not disable navigation. Icon-only tabs keep their label as their accessible name, replace the glyph for error/caution and omit counts. Numeric zero is visible. Arrow/Home/End keys move focus; Enter/Space activate manual tabs. Rings appear only during keyboard navigation. The playground controls the first tab; hosts own panel content, validation, translations and counts."}},controls:{include:["size","value","label","leadingIcon","iconOnly","showCounter","count","status","statusLabel","disabled","activateOnFocus"]}},args:{size:"default",value:"concepts",label:"Concepts",leadingIcon:!0,iconOnly:!1,showCounter:!0,count:0,status:"default",statusLabel:"This section needs attention",disabled:!1,activateOnFocus:!0,onValueChange:f()},argTypes:{size:{control:"inline-radio",options:["default","small","large"],description:"Root size; selected state and labels survive size changes."},value:{control:"select",options:["concepts","recipes","finished-goods"],description:"Controlled selection in this local interactive fixture. Clicks and keyboard navigation update the local value."},label:{control:"text",description:"Trigger label for the first tab. Plain text reserves selected-weight width and names icon-only tabs."},leadingIcon:{control:"boolean",if:{arg:"iconOnly",truthy:!1},description:"Playground only: provide the first tab's optional leadingIcon. Other tabs keep their configured icons."},iconOnly:{control:"boolean",description:"First tab only. Its label remains the accessible name; counts are omitted."},showCounter:{control:"boolean",if:{arg:"iconOnly",truthy:!1},description:"Playground only: supply or omit the first tab's optional count."},count:{control:"text",if:{arg:"iconOnly",truthy:!1},description:"First tab count; numeric zero and host-formatted strings are supported."},status:{control:"inline-radio",options:["default","error","caution"],description:"First tab status. Error and caution keep selection independent and require statusLabel."},statusLabel:{control:"text",if:{arg:"status",neq:"default"},description:"Translated status description linked to the first tab through aria-describedby."},disabled:{control:"boolean",description:"Disables activation of the first tab; arrow-key focus keeps it discoverable."},activateOnFocus:{control:"boolean",description:"List behavior. False moves focus without changing the panel until Enter or Space."},onValueChange:{control:!1}},render:i=>d.jsx(w,{kind:"pill",...i})},s={},r={render:()=>d.jsx(u,{kind:"pill"})},l={render:()=>d.jsx(h,{kind:"pill"})},c={render:()=>d.jsx(u,{kind:"pill"}),play:async({canvasElement:i})=>{const t=b(i),o=t.getByRole("tab",{name:"Concepts"});await a.click(o),await a.hover(o),await a.keyboard("{ArrowRight}"),await e(t.getByRole("tab",{name:"Recipes"})).toHaveFocus(),await e(t.getByRole("tabpanel")).toHaveTextContent("Recipes panel"),await a.keyboard("{ArrowRight}{ArrowRight}");const n=t.getByRole("tab",{name:"Unavailable"});await e(n).toHaveFocus(),await e(n).toHaveAttribute("aria-disabled","true"),await e(t.getByRole("tabpanel")).toHaveTextContent("Finished Goods panel"),await a.keyboard("{ArrowRight}"),await e(t.getByRole("tab",{name:"Overview"})).toHaveFocus(),await e(t.getByRole("tabpanel")).toHaveTextContent("Overview panel"),await a.keyboard("{Home}"),await e(o).toHaveFocus(),await e(o).toHaveAttribute("aria-selected","true"),await e(n).toHaveAttribute("aria-selected","false")}},p={args:{activateOnFocus:!1},play:async({canvasElement:i})=>{const t=b(i),o=t.getByRole("tab",{name:"Concepts"}),n=t.getByRole("tab",{name:"Recipes"});await a.click(o),await a.keyboard("{ArrowRight}"),await e(n).toHaveFocus(),await e(o).toHaveAttribute("aria-selected","true"),await a.keyboard("{Enter}"),await e(n).toHaveAttribute("aria-selected","true"),await e(t.getByRole("tabpanel")).toHaveTextContent("Recipes panel")}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:"{}",...s.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  render: () => <TabberStateSpecimen kind="pill" />
}`,...r.parameters?.docs?.source},description:{story:"No authored play: all numbered anatomy targets coexist in the actual components.",...r.parameters?.docs?.description}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  render: () => <TabberSizeSpecimens kind="pill" />
}`,...l.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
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
}`,...c.parameters?.docs?.source}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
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
}`,...p.parameters?.docs?.source}}};const me=["Playground","Anatomy","StatesAndSizes","KeyboardNavigation","ManualActivation"];export{r as Anatomy,c as KeyboardNavigation,p as ManualActivation,s as Playground,l as StatesAndSizes,me as __namedExportsOrder,be as default};
