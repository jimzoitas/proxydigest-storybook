import{j as i,r as m}from"./iframe-BaLKXTVZ.js";import{S as l,F as p}from"./single-choice-filter-DoqVGuJ-.js";import"./preload-helper-PPVm8Dsz.js";import"./active-filters-CzkU3vY9.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./chevron-down-BjwREyWe.js";import"./createLucideIcon-DNtxnA9F.js";import"./AccordionPanel-jxWYVkcE.js";import"./useControlled-JgfR-dV3.js";import"./useIsoLayoutEffect-C6mWaHgt.js";import"./useRenderElement-DAEH321m.js";import"./CompositeList-DtLmCvaP.js";import"./useCompositeListItem-B2dRk4LA.js";import"./useBaseUiId-CDQFHEGJ.js";import"./reason-parts-C-b8wyME.js";import"./useCollapsiblePanel-D9BgXSQB.js";import"./useTransitionStatus-CLJOv6ZZ.js";import"./useAnimationFrame-B_VK79Jr.js";import"./useOnMount-CcAT8FYF.js";import"./formatErrorMessage-ChoxhDD1.js";import"./addEventListener-C7Nm7Zds.js";import"./useTimeout-Cl7n1FGb.js";import"./useValueAsRef-LzBOYc3a.js";import"./useOpenChangeComplete-fLRC01VO.js";import"./index-BJYDNYpJ.js";import"./index-Br2N4uY4.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useButton-4nJwHHGe.js";import"./RadioGroup-4CiO-yhw.js";import"./visuallyHidden-BsIGJQ4u.js";import"./useSetFieldFocused-DDM0Stcp.js";import"./CompositeRoot-C7EtBOBJ.js";import"./isElementDisabled-CwHw_lZC.js";import"./composite-DrRmP47D.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./DirectionContext-DtHgm1Oz.js";import"./CompositeItem-gtPla5_J.js";import"./useCompositeItem-_f5if5zi.js";import"./FieldItemContext-BTkFux06.js";import"./useAriaLabelledBy-Bi8nm0pX.js";import"./serializeValue-B8e3iXO-.js";import"./useValueChanged-DBQCBTJI.js";import"./radio-group-gseDToOd.js";/* empty css                 */import"./check-DGoJPAKZ.js";import"./circle-D09d7Xv4.js";import"./RadioIndicator-DfL0Kdlq.js";const{expect:r,fn:c,userEvent:u,within:d}=__STORYBOOK_MODULE_TEST__;function h(e){const[t,s]=m.useState(e.value);return i.jsx(p,{defaultOpen:[e.sectionValue],children:i.jsx(l,{...e,value:t,onValueChange:n=>{s(n),e.onValueChange(n)}})})}const pe={title:"Design System Package/Filtering/Single Choice Filter",component:l,args:{sectionValue:"owner",title:"Owner",options:[{value:"all",label:"All"},{value:"mine",label:"Mine"},{value:"shared",label:"Shared with me"}],value:"all",defaultValue:"all",onValueChange:c(),labels:{clear:"Clear",clearFilter:e=>`Clear ${e} filter`}},render:e=>i.jsx(h,{...e},e.value),parameters:{docs:{description:{component:"Use a single-choice sidebar filter when exactly one option stays selected. The default counts as zero. Selecting any other option adds one active filter with the option label as its summary. Clear restores the default. The host supplies labels, option values and query behavior."}}}},o={},a={args:{value:"shared"},play:async({canvasElement:e})=>{const t=d(e);await r(t.getByRole("radio",{name:"Shared with me"})).toBeChecked(),await u.click(t.getByRole("button",{name:"Clear Owner filter"})),await r(t.getByRole("radio",{name:"All"})).toBeChecked(),await r(t.getByRole("button",{name:"Owner"})).toHaveFocus()}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:"{}",...o.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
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
