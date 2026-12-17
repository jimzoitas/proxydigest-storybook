import{j as b}from"./iframe-BO8qwF3U.js";import{b as g,a as y,T as w,P as h}from"./tabber-DgcLaI-Q.js";import{T as f,a as v,b as x}from"./tabber-story-BPuV0oHT.js";import"./preload-helper-PPVm8Dsz.js";import"./tabs-rail-TzxkE6wM.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./icon-ZJOKO9Pj.js";import"./circle-alert-AUVowfbl.js";import"./createLucideIcon-DBy6UvyE.js";import"./triangle-alert-BbNsWqeH.js";import"./indicator-BAyCcRcj.js";import"./tooltip-BnrLWnt-.js";import"./tokens-BZQlh9Nq.js";import"./floating-BNEmHnI0.js";import"./TooltipProvider-CCkoXjL8.js";import"./ReactStore-v6qU-lRC.js";import"./index-BmjRwF56.js";import"./index-CLQWh1hF.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-Bnjx8ex8.js";import"./useIsoLayoutEffect-CGVokDqC.js";import"./useRenderElement-CQTZMYhI.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-CI4ExhLb.js";import"./with-selector-92Sr4bnX.js";import"./FloatingRootStore-DvNI61_t.js";import"./useOpenChangeComplete-BjNp8Xyx.js";import"./useAnimationFrame-Cg75LZEs.js";import"./useOnMount-v9iYAIih.js";import"./useTimeout-BOz7Mrvq.js";import"./useTransitionStatus-Kd0RIg5w.js";import"./store-CMS19Kdq.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-CU6rYCiB.js";import"./useBaseUiId-CRMKEYDc.js";import"./safePolygon-DQ8-1cH7.js";import"./useFocus-S7d_z8Pi.js";import"./usePopupHandleStore-DL3hP92D.js";import"./FloatingPortalLite-Dqk1IbrT.js";import"./usePositioner-Dm0_QklR.js";import"./DirectionContext--aLiqhlN.js";import"./TabsList-TUqPl2pP.js";import"./useControlled-BYwke4bE.js";import"./CompositeList-UZ7mYvBz.js";import"./useCompositeListItem-R-evizpM.js";import"./CompositeRoot-VEFHfbuy.js";import"./isElementDisabled-CwHw_lZC.js";import"./composite-DrRmP47D.js";import"./useButton-ByW4Oq1S.js";import"./useCompositeItem-D0RqAGpP.js";import"./inertValue-DK4AOO8V.js";/* empty css                     */import"./clipboard-list-CShhNqbi.js";import"./info-Ba9tvK0U.js";import"./tag-D8C70ClQ.js";import"./sparkles-CbVvanhn.js";import"./flask-conical-DGWhQBbI.js";import"./package-DLI9s_C2.js";import"./layout-grid-L0tVchB6.js";const{expect:e,fn:R,userEvent:n,within:s}=__STORYBOOK_MODULE_TEST__,Pe={title:"Components/Navigation/Pill Tabber",component:h,subcomponents:{PillTabberList:w,PillTabberTrigger:y,PillTabberContent:g},tags:["autodocs"],parameters:{catalogueRuntime:"design-system",layout:"padded",docs:{description:{component:"Primary section navigation with separate filled tabs. Large uses a soft selected surface, 14px labels and 36px targets for primary page navigation. Default is 32px high and Small is 28px at the default root size. The selected label is reserved at semibold width in every state, preventing hover/selection shifts. Use Segmented Tabber for quieter secondary views. Root supports controlled value/onValueChange or uncontrolled defaultValue; List supports automatic activation or activateOnFocus=false. Trigger accepts label, optional leadingIcon/count/countLabel, iconOnly, disabled and status. Name each List with aria-label or aria-labelledby and match trigger/panel values. Supply countLabel when the count adds useful accessible context. Error/caution require a translated statusLabel; the status is described to assistive technology and does not disable navigation. Icon-only tabs keep their label as their accessible name, replace the glyph for error/caution and omit counts. Numeric zero is visible. Arrow/Home/End keys move focus; Enter/Space activate manual tabs. Rings appear only during keyboard navigation. The playground controls the first tab; hosts own panel content, validation, translations and counts."}},controls:{include:["size","value","label","leadingIcon","iconOnly","showCounter","count","status","statusLabel","disabled","activateOnFocus"]}},args:{size:"default",value:"concepts",label:"Concepts",leadingIcon:!0,iconOnly:!1,showCounter:!0,count:0,status:"default",statusLabel:"This section needs attention",disabled:!1,activateOnFocus:!0,onValueChange:R()},argTypes:{size:{control:"inline-radio",options:["default","small","large"],description:"Root size; selected state and labels survive size changes."},value:{control:"select",options:["concepts","recipes","finished-goods"],description:"Controlled selection in this local interactive fixture. Clicks and keyboard navigation update the local value."},label:{control:"text",description:"Trigger label for the first tab. Plain text reserves selected-weight width and names icon-only tabs."},leadingIcon:{control:"boolean",if:{arg:"iconOnly",truthy:!1},description:"Playground only: provide the first tab's optional leadingIcon. Other tabs keep their configured icons."},iconOnly:{control:"boolean",description:"First tab only. Its label remains the accessible name; counts are omitted."},showCounter:{control:"boolean",if:{arg:"iconOnly",truthy:!1},description:"Playground only: supply or omit the first tab's optional count."},count:{control:"text",if:{arg:"iconOnly",truthy:!1},description:"First tab count; numeric zero and host-formatted strings are supported."},status:{control:"inline-radio",options:["default","error","caution"],description:"First tab status. Error and caution keep selection independent and require statusLabel."},statusLabel:{control:"text",if:{arg:"status",neq:"default"},description:"Translated status description linked to the first tab through aria-describedby."},disabled:{control:"boolean",description:"Disables activation of the first tab; arrow-key focus keeps it discoverable."},activateOnFocus:{control:"boolean",description:"List behavior. False moves focus without changing the panel until Enter or Space."},onValueChange:{control:!1}},render:o=>b.jsx(f,{kind:"pill",...o})},c={},l={args:{size:"large",label:"Overview",iconOnly:!0},play:async({canvasElement:o})=>{const t=s(o).getByRole("tab",{name:"Overview"});await n.hover(t);const a=s(o.ownerDocument.body);await e(await a.findByRole("tooltip")).toHaveTextContent("Overview"),await n.unhover(t)}},p={args:{size:"large",count:11},play:async({canvasElement:o})=>{const t=s(o),a=t.getByText("11");await e(a).toHaveAttribute("data-variant","secondary"),await e(a).toHaveAttribute("data-appearance","subtle-selection"),await n.click(t.getByRole("tab",{name:"Recipes"})),await e(a).toBeVisible()}},r={render:()=>b.jsx(v,{kind:"pill"})},u={render:()=>b.jsx(x,{kind:"pill"})},d={render:()=>b.jsx(v,{kind:"pill"}),play:async({canvasElement:o})=>{const t=s(o),a=t.getByRole("tab",{name:"Concepts"});await n.click(a),await n.hover(a),await n.keyboard("{ArrowRight}"),await e(t.getByRole("tab",{name:"Recipes"})).toHaveFocus(),await e(t.getByRole("tabpanel")).toHaveTextContent("Recipes panel"),await n.keyboard("{ArrowRight}{ArrowRight}");const i=t.getByRole("tab",{name:"Unavailable"});await e(i).toHaveFocus(),await e(i).toHaveAttribute("aria-disabled","true"),await e(t.getByRole("tabpanel")).toHaveTextContent("Finished Goods panel"),await n.keyboard("{ArrowRight}"),await e(t.getByRole("tab",{name:"Overview"})).toHaveFocus(),await e(t.getByRole("tabpanel")).toHaveTextContent("Overview panel"),await n.keyboard("{Home}"),await e(a).toHaveFocus(),await e(a).toHaveAttribute("aria-selected","true"),await e(i).toHaveAttribute("aria-selected","false")}},m={args:{activateOnFocus:!1},play:async({canvasElement:o})=>{const t=s(o),a=t.getByRole("tab",{name:"Concepts"}),i=t.getByRole("tab",{name:"Recipes"});await n.click(a),await n.keyboard("{ArrowRight}"),await e(i).toHaveFocus(),await e(a).toHaveAttribute("aria-selected","true"),await n.keyboard("{Enter}"),await e(i).toHaveAttribute("aria-selected","true"),await e(t.getByRole("tabpanel")).toHaveTextContent("Recipes panel")}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:"{}",...c.parameters?.docs?.source}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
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
