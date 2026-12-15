import{j as d}from"./iframe-BsAl6Sa_.js";import{c as m,b as v,a as g,P as y}from"./tabber-Bbd5eylw.js";import{T as w,a as u,b as h}from"./tabber-story-Cy4Fm_MU.js";import"./preload-helper-PPVm8Dsz.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./icon-BG3IyeT9.js";import"./circle-alert-DZxMWjp2.js";import"./createLucideIcon-EFLhlGgX.js";import"./triangle-alert-Xng7pcr2.js";import"./indicator-cTGK9osh.js";import"./TabsList-C9qaEZyr.js";import"./useControlled-rr0lp921.js";import"./useIsoLayoutEffect-M-4Wpauv.js";import"./useRenderElement-gHkvd7fG.js";import"./CompositeList-D8hnLZk9.js";import"./useCompositeListItem-BZXHJN1L.js";import"./reason-parts-DqKsdC5t.js";import"./owner-CvMgaIeV.js";import"./useBaseUiId-0TWKCUhR.js";import"./CompositeRoot-Bo9Uj5Z1.js";import"./isElementDisabled-CwHw_lZC.js";import"./composite-DrRmP47D.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./useButton-x1zgUIn0.js";import"./formatErrorMessage-ChoxhDD1.js";import"./DirectionContext-DV8-hmN6.js";import"./useCompositeItem-DZw9fRZB.js";import"./inertValue-BuS5X-bJ.js";import"./useOpenChangeComplete-DtN4XdSP.js";import"./index-CzcO0qz7.js";import"./index-B9TONg8Z.js";import"./useAnimationFrame-gSJXAqu9.js";import"./useOnMount-DYUkjYsl.js";import"./useTransitionStatus-gHQJ3Dxh.js";/* empty css                     */import"./clipboard-list-BeQSA1LK.js";import"./info-DVBHBKqr.js";import"./tag-YoGdETaY.js";import"./sparkles-4KKxink3.js";import"./flask-conical-5Y_a8LHq.js";import"./package-Bz7vKE9z.js";import"./layout-grid-DaGNksEL.js";const{expect:e,fn:f,userEvent:a,within:b}=__STORYBOOK_MODULE_TEST__,ue={title:"Components/Navigation/Pill Tabber",component:y,subcomponents:{PillTabberList:g,PillTabberTrigger:v,PillTabberContent:m},tags:["autodocs"],parameters:{catalogueRuntime:"design-system",layout:"padded",docs:{description:{component:"Primary section navigation with separate filled tabs. Default items are 32px high; Small items are 28px at the default root size. The selected label is reserved at semibold width in every state, preventing hover/selection shifts. Use Segmented Tabber for quieter secondary views. Root supports controlled value/onValueChange or uncontrolled defaultValue; List supports automatic activation or activateOnFocus=false. Trigger accepts label, optional leadingIcon/count/countLabel, iconOnly, disabled and status. Name each List with aria-label or aria-labelledby and match trigger/panel values. Supply countLabel when the count adds useful accessible context. Error/caution require a translated statusLabel; the status is described to assistive technology and does not disable navigation. Icon-only tabs keep their label as their accessible name, replace the glyph for error/caution and omit counts. Numeric zero is visible. Arrow/Home/End keys move focus; Enter/Space activate manual tabs. Rings appear only during keyboard navigation. The playground controls the first tab; hosts own panel content, validation, translations and counts."}},controls:{include:["size","value","label","leadingIcon","iconOnly","showCounter","count","status","statusLabel","disabled","activateOnFocus"]}},args:{size:"default",value:"concepts",label:"Concepts",leadingIcon:!0,iconOnly:!1,showCounter:!0,count:0,status:"default",statusLabel:"This section needs attention",disabled:!1,activateOnFocus:!0,onValueChange:f()},argTypes:{size:{control:"inline-radio",options:["default","small"],description:"Root size; selected state and labels survive size changes."},value:{control:"select",options:["concepts","recipes","finished-goods"],description:"Controlled selection in this local interactive fixture. Clicks and keyboard navigation update the local value."},label:{control:"text",description:"Trigger label for the first tab. Plain text reserves selected-weight width and names icon-only tabs."},leadingIcon:{control:"boolean",if:{arg:"iconOnly",truthy:!1},description:"Playground only: provide the first tab's optional leadingIcon. Other tabs keep their configured icons."},iconOnly:{control:"boolean",description:"First tab only. Its label remains the accessible name; counts are omitted."},showCounter:{control:"boolean",if:{arg:"iconOnly",truthy:!1},description:"Playground only: supply or omit the first tab's optional count."},count:{control:"text",if:{arg:"iconOnly",truthy:!1},description:"First tab count; numeric zero and host-formatted strings are supported."},status:{control:"inline-radio",options:["default","error","caution"],description:"First tab status. Error and caution keep selection independent and require statusLabel."},statusLabel:{control:"text",if:{arg:"status",neq:"default"},description:"Translated status description linked to the first tab through aria-describedby."},disabled:{control:"boolean",description:"Disables activation of the first tab; arrow-key focus keeps it discoverable."},activateOnFocus:{control:"boolean",description:"List behavior. False moves focus without changing the panel until Enter or Space."},onValueChange:{control:!1}},render:i=>d.jsx(w,{kind:"pill",...i})},s={},r={render:()=>d.jsx(u,{kind:"pill"})},l={render:()=>d.jsx(h,{kind:"pill"})},c={render:()=>d.jsx(u,{kind:"pill"}),play:async({canvasElement:i})=>{const t=b(i),o=t.getByRole("tab",{name:"Concepts"});await a.click(o),await a.hover(o),await a.keyboard("{ArrowRight}"),await e(t.getByRole("tab",{name:"Recipes"})).toHaveFocus(),await e(t.getByRole("tabpanel")).toHaveTextContent("Recipes panel"),await a.keyboard("{ArrowRight}{ArrowRight}");const n=t.getByRole("tab",{name:"Unavailable"});await e(n).toHaveFocus(),await e(n).toHaveAttribute("aria-disabled","true"),await e(t.getByRole("tabpanel")).toHaveTextContent("Finished Goods panel"),await a.keyboard("{ArrowRight}"),await e(t.getByRole("tab",{name:"Overview"})).toHaveFocus(),await e(t.getByRole("tabpanel")).toHaveTextContent("Overview panel"),await a.keyboard("{Home}"),await e(o).toHaveFocus(),await e(o).toHaveAttribute("aria-selected","true"),await e(n).toHaveAttribute("aria-selected","false")}},p={args:{activateOnFocus:!1},play:async({canvasElement:i})=>{const t=b(i),o=t.getByRole("tab",{name:"Concepts"}),n=t.getByRole("tab",{name:"Recipes"});await a.click(o),await a.keyboard("{ArrowRight}"),await e(n).toHaveFocus(),await e(o).toHaveAttribute("aria-selected","true"),await a.keyboard("{Enter}"),await e(n).toHaveAttribute("aria-selected","true"),await e(t.getByRole("tabpanel")).toHaveTextContent("Recipes panel")}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:"{}",...s.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
}`,...p.parameters?.docs?.source}}};const be=["Playground","Anatomy","StatesAndSizes","KeyboardNavigation","ManualActivation"];export{r as Anatomy,c as KeyboardNavigation,p as ManualActivation,s as Playground,l as StatesAndSizes,be as __namedExportsOrder,ue as default};
