import{j as i,r as m}from"./iframe-BhTdOXay.js";import{S as l,F as p}from"./single-choice-filter-BVVCTMvz.js";import"./preload-helper-PPVm8Dsz.js";import"./active-filters-D6_rTlUD.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./chevron-down-CbkasQi6.js";import"./createLucideIcon-CNLlmQGS.js";import"./AccordionPanel-C7lehf-u.js";import"./useControlled-XXrZPAbw.js";import"./useIsoLayoutEffect-C9zIA7pC.js";import"./useRenderElement-Bt62cZ9x.js";import"./CompositeList-B6nQ-XbJ.js";import"./useCompositeListItem-BPmTuZOm.js";import"./useBaseUiId-EgZJ7mry.js";import"./reason-parts-C80QYobX.js";import"./useCollapsiblePanel-DPTV-HDn.js";import"./useTransitionStatus-DYy0cioq.js";import"./useAnimationFrame-Pw_rBXOU.js";import"./useOnMount-DhxQIUvQ.js";import"./formatErrorMessage-ChoxhDD1.js";import"./addEventListener-C7Nm7Zds.js";import"./useTimeout-Z6fnq025.js";import"./useValueAsRef-CdE3VXAA.js";import"./useOpenChangeComplete-BRYPtP3k.js";import"./index-DzfwPJdV.js";import"./index-CMlDtfUH.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useButton-Ca47kTRb.js";import"./RadioIndicator-q9LDt005.js";import"./composite-DrRmP47D.js";import"./CompositeRoot-BWPc_8fX.js";import"./isElementDisabled-CwHw_lZC.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./DirectionContext-D4PhCBTN.js";import"./useLabelableId-4IbTrsO5.js";import"./useValueChanged-DSZJ1gQS.js";import"./visuallyHidden-BsIGJQ4u.js";import"./CompositeItem-D2EOZyqh.js";import"./useCompositeItem-Bb25rxI5.js";import"./FieldItemContext-VVe2TkKe.js";import"./useAriaLabelledBy-CSGLbPlJ.js";import"./serializeValue-B8e3iXO-.js";import"./radio-group-DV4uXnmP.js";/* empty css                 */import"./check-CDFeIyWf.js";import"./circle-DMy-ffuj.js";const{expect:r,fn:c,userEvent:u,within:d}=__STORYBOOK_MODULE_TEST__;function h(e){const[t,s]=m.useState(e.value);return i.jsx(p,{defaultOpen:[e.sectionValue],children:i.jsx(l,{...e,value:t,onValueChange:n=>{s(n),e.onValueChange(n)}})})}const me={title:"Design System Package/Filtering/Single Choice Filter",component:l,args:{sectionValue:"owner",title:"Owner",options:[{value:"all",label:"All"},{value:"mine",label:"Mine"},{value:"shared",label:"Shared with me"}],value:"all",defaultValue:"all",onValueChange:c(),labels:{clear:"Clear",clearFilter:e=>`Clear ${e} filter`}},render:e=>i.jsx(h,{...e},e.value),parameters:{docs:{description:{component:"Use a single-choice sidebar filter when exactly one option stays selected. The default counts as zero. Selecting any other option adds one active filter with the option label as its summary. Clear restores the default. The host supplies labels, option values and query behavior."}}}},a={},o={args:{value:"shared"},play:async({canvasElement:e})=>{const t=d(e);await r(t.getByRole("radio",{name:"Shared with me"})).toBeChecked(),await u.click(t.getByRole("button",{name:"Clear Owner filter"})),await r(t.getByRole("radio",{name:"All"})).toBeChecked(),await r(t.getByRole("button",{name:"Owner"})).toHaveFocus()}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:"{}",...a.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
}`,...o.parameters?.docs?.source}}};const pe=["Owner","RestoredSelection"];export{a as Owner,o as RestoredSelection,pe as __namedExportsOrder,me as default};
