import{j as i,r as m}from"./iframe-Dy0HJEfK.js";import{S as l,F as p}from"./single-choice-filter-BouFEKev.js";import"./preload-helper-PPVm8Dsz.js";import"./active-filters-CsFU31qV.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./chevron-down-Djpa4UD-.js";import"./createLucideIcon-BdSMfhIF.js";import"./AccordionPanel-Dw15xkc6.js";import"./useControlled-B1HwtzTe.js";import"./useIsoLayoutEffect-D04SNEy9.js";import"./useRenderElement-B0MWwh5Y.js";import"./CompositeList-BQqAutJI.js";import"./useCompositeListItem-BFfgZxXN.js";import"./useBaseUiId-D29YLuz9.js";import"./reason-parts-ClNXJpRT.js";import"./useCollapsiblePanel-CL4L8gM3.js";import"./useTransitionStatus-DPT6hmZ8.js";import"./useAnimationFrame-C8y0bZVs.js";import"./useOnMount-DuQyQp5Q.js";import"./formatErrorMessage-ChoxhDD1.js";import"./addEventListener-C7Nm7Zds.js";import"./useTimeout-DsX1w8tw.js";import"./useValueAsRef-CsaJrdyT.js";import"./useOpenChangeComplete-CFy-A2Jf.js";import"./index-t8yarmUK.js";import"./index-COZFvgRz.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useButton-CLHA4EzI.js";import"./RadioGroup-SIJfH3Wj.js";import"./visuallyHidden-BsIGJQ4u.js";import"./useSetFieldFocused-DDQ9_vCV.js";import"./CompositeRoot-Cewr2R3M.js";import"./isElementDisabled-CwHw_lZC.js";import"./composite-DrRmP47D.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./DirectionContext-DBQ4fUTE.js";import"./CompositeItem-COa4ng3F.js";import"./useCompositeItem-KeWlH8N9.js";import"./FieldItemContext-CEwmyCaQ.js";import"./useAriaLabelledBy-C4K6PMsb.js";import"./serializeValue-B8e3iXO-.js";import"./useValueChanged-D2jE_97s.js";import"./radio-group-ChEL5dRQ.js";/* empty css                 */import"./check-mFs9e010.js";import"./circle-BOQzMWpL.js";import"./RadioIndicator-4W4n5XHo.js";const{expect:r,fn:c,userEvent:u,within:d}=__STORYBOOK_MODULE_TEST__;function h(e){const[t,s]=m.useState(e.value);return i.jsx(p,{defaultOpen:[e.sectionValue],children:i.jsx(l,{...e,value:t,onValueChange:n=>{s(n),e.onValueChange(n)}})})}const pe={title:"Design System Package/Filtering/Single Choice Filter",component:l,args:{sectionValue:"owner",title:"Owner",options:[{value:"all",label:"All"},{value:"mine",label:"Mine"},{value:"shared",label:"Shared with me"}],value:"all",defaultValue:"all",onValueChange:c(),labels:{clear:"Clear",clearFilter:e=>`Clear ${e} filter`}},render:e=>i.jsx(h,{...e},e.value),parameters:{docs:{description:{component:"Use a single-choice sidebar filter when exactly one option stays selected. The default counts as zero. Selecting any other option adds one active filter with the option label as its summary. Clear restores the default. The host supplies labels, option values and query behavior."}}}},o={},a={args:{value:"shared"},play:async({canvasElement:e})=>{const t=d(e);await r(t.getByRole("radio",{name:"Shared with me"})).toBeChecked(),await u.click(t.getByRole("button",{name:"Clear Owner filter"})),await r(t.getByRole("radio",{name:"All"})).toBeChecked(),await r(t.getByRole("button",{name:"Owner"})).toHaveFocus()}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:"{}",...o.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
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
