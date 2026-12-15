import{j as i,r as m}from"./iframe-fGB-zvpx.js";import{S as l,F as p}from"./single-choice-filter-BgFMWplV.js";import"./preload-helper-PPVm8Dsz.js";import"./active-filters-aJDr2htm.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./chevron-down-IxshVdp-.js";import"./createLucideIcon-Dw-3MeJl.js";import"./AccordionPanel-wXWYS1lf.js";import"./useControlled-BY21fgyj.js";import"./useIsoLayoutEffect-7FqOw3na.js";import"./useRenderElement-CdGnls0R.js";import"./CompositeList-BXqsdmby.js";import"./useCompositeListItem-AVeLf3fH.js";import"./useBaseUiId-DO3Ko0t0.js";import"./reason-parts-CmOINPiW.js";import"./useCollapsiblePanel-CkWf2kCk.js";import"./useTransitionStatus-D2HGVIf0.js";import"./useAnimationFrame-qfMpzzIi.js";import"./useOnMount-DOGDA9mL.js";import"./formatErrorMessage-ChoxhDD1.js";import"./addEventListener-C7Nm7Zds.js";import"./useTimeout-DiKvOeoz.js";import"./useValueAsRef-CcVC5gYQ.js";import"./useOpenChangeComplete-DRcXiP2t.js";import"./index-b50tLOK9.js";import"./index-ISsngAd-.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useButton-BvMrkGKj.js";import"./RadioGroup-CSI2y_0b.js";import"./visuallyHidden-BsIGJQ4u.js";import"./useSetFieldFocused-BZ0ddEmx.js";import"./CompositeRoot-Cn89bmEx.js";import"./isElementDisabled-CwHw_lZC.js";import"./composite-DrRmP47D.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./DirectionContext-AQHfue0C.js";import"./CompositeItem-BuRPbCHy.js";import"./useCompositeItem-4BfnytCe.js";import"./FieldItemContext-CnqFcwZF.js";import"./useAriaLabelledBy-CdgPHw3g.js";import"./serializeValue-B8e3iXO-.js";import"./useValueChanged-BkQpcsRk.js";import"./radio-group-B1-Mh6qC.js";/* empty css                 */import"./check-BGrlKTXE.js";import"./circle-4tTAbBdj.js";import"./RadioIndicator-DyWvukfQ.js";const{expect:r,fn:c,userEvent:u,within:d}=__STORYBOOK_MODULE_TEST__;function h(e){const[t,s]=m.useState(e.value);return i.jsx(p,{defaultOpen:[e.sectionValue],children:i.jsx(l,{...e,value:t,onValueChange:n=>{s(n),e.onValueChange(n)}})})}const pe={title:"Design System Package/Filtering/Single Choice Filter",component:l,args:{sectionValue:"owner",title:"Owner",options:[{value:"all",label:"All"},{value:"mine",label:"Mine"},{value:"shared",label:"Shared with me"}],value:"all",defaultValue:"all",onValueChange:c(),labels:{clear:"Clear",clearFilter:e=>`Clear ${e} filter`}},render:e=>i.jsx(h,{...e},e.value),parameters:{docs:{description:{component:"Use a single-choice sidebar filter when exactly one option stays selected. The default counts as zero. Selecting any other option adds one active filter with the option label as its summary. Clear restores the default. The host supplies labels, option values and query behavior."}}}},o={},a={args:{value:"shared"},play:async({canvasElement:e})=>{const t=d(e);await r(t.getByRole("radio",{name:"Shared with me"})).toBeChecked(),await u.click(t.getByRole("button",{name:"Clear Owner filter"})),await r(t.getByRole("radio",{name:"All"})).toBeChecked(),await r(t.getByRole("button",{name:"Owner"})).toHaveFocus()}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:"{}",...o.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  args: {
    value: "shared"
  },
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByRole("radio", {
      name: "Shared with me"
    })).toBeChecked();
    await userEvent.click(canvas.getByRole("button", {
      name: "Clear Owner filter"
    }));
    await expect(canvas.getByRole("radio", {
      name: "All"
    })).toBeChecked();
    await expect(canvas.getByRole("button", {
      name: "Owner"
    })).toHaveFocus();
  }
}`,...a.parameters?.docs?.source}}};const ce=["Owner","RestoredSelection"];export{o as Owner,a as RestoredSelection,ce as __namedExportsOrder,pe as default};
