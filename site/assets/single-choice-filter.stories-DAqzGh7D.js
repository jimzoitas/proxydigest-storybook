import{j as i,r as m}from"./iframe-BIKLhLkC.js";import{S as l,F as p}from"./single-choice-filter-BIQ5ur4z.js";import"./preload-helper-PPVm8Dsz.js";import"./active-filters-BUfNhvNW.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./chevron-down-CbssQrrm.js";import"./createLucideIcon-S--tn2u3.js";import"./AccordionPanel-BJB6F0dq.js";import"./useControlled-DOZlrs7s.js";import"./useIsoLayoutEffect-BfyPM4y3.js";import"./useRenderElement-C1kOFS18.js";import"./CompositeList-CnIxf6VV.js";import"./useCompositeListItem-C0QT3bea.js";import"./useBaseUiId-Br3FVq_U.js";import"./reason-parts-BcPm8xmH.js";import"./useCollapsiblePanel-DZiw4D_B.js";import"./useTransitionStatus-BpXTImwA.js";import"./useAnimationFrame-DdPX3ZqQ.js";import"./useOnMount-BALEuz1S.js";import"./formatErrorMessage-ChoxhDD1.js";import"./addEventListener-C7Nm7Zds.js";import"./useTimeout-CHLtYGZs.js";import"./useValueAsRef-DFXJoZxu.js";import"./useOpenChangeComplete-BejOLEzM.js";import"./index-CT5b0-Ri.js";import"./index-B8ZFGp2S.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useButton-DPGyGbSf.js";import"./RadioGroup-DkHNtyzo.js";import"./visuallyHidden-BsIGJQ4u.js";import"./useSetFieldFocused-aucaXQw1.js";import"./CompositeRoot-3qd05Cmp.js";import"./isElementDisabled-CwHw_lZC.js";import"./composite-DrRmP47D.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./DirectionContext-CNw9OywM.js";import"./CompositeItem-pVYN5SWb.js";import"./useCompositeItem-DfB-tNXR.js";import"./FieldItemContext-DTKFaVzm.js";import"./useAriaLabelledBy-n9hSGZiX.js";import"./serializeValue-B8e3iXO-.js";import"./useValueChanged-BQy7zv2O.js";import"./radio-group-BOPkduzI.js";/* empty css                 */import"./check-BxFIAB7Y.js";import"./circle-m2OcbZaG.js";import"./RadioIndicator-DsD04IxH.js";const{expect:r,fn:c,userEvent:u,within:d}=__STORYBOOK_MODULE_TEST__;function h(e){const[t,s]=m.useState(e.value);return i.jsx(p,{defaultOpen:[e.sectionValue],children:i.jsx(l,{...e,value:t,onValueChange:n=>{s(n),e.onValueChange(n)}})})}const pe={title:"Design System Package/Filtering/Single Choice Filter",component:l,args:{sectionValue:"owner",title:"Owner",options:[{value:"all",label:"All"},{value:"mine",label:"Mine"},{value:"shared",label:"Shared with me"}],value:"all",defaultValue:"all",onValueChange:c(),labels:{clear:"Clear",clearFilter:e=>`Clear ${e} filter`}},render:e=>i.jsx(h,{...e},e.value),parameters:{docs:{description:{component:"Use a single-choice sidebar filter when exactly one option stays selected. The default counts as zero. Selecting any other option adds one active filter with the option label as its summary. Clear restores the default. The host supplies labels, option values and query behavior."}}}},o={},a={args:{value:"shared"},play:async({canvasElement:e})=>{const t=d(e);await r(t.getByRole("radio",{name:"Shared with me"})).toBeChecked(),await u.click(t.getByRole("button",{name:"Clear Owner filter"})),await r(t.getByRole("radio",{name:"All"})).toBeChecked(),await r(t.getByRole("button",{name:"Owner"})).toHaveFocus()}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:"{}",...o.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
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
