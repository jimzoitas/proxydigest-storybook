import{j as i,r as m}from"./iframe-BOeViK3F.js";import{S as l,F as p}from"./single-choice-filter-le2vi-qW.js";import"./preload-helper-PPVm8Dsz.js";import"./active-filters-BtYKSTw1.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./chevron-down-CgKIm4j5.js";import"./createLucideIcon-CnpZjl7h.js";import"./AccordionPanel-krhYnwCj.js";import"./useControlled-CvBwikK2.js";import"./useIsoLayoutEffect-BWamCV5m.js";import"./useRenderElement-CunoHyVm.js";import"./CompositeList-BfbkCMIY.js";import"./useCompositeListItem-DtpShkMz.js";import"./useBaseUiId-BtN52xcA.js";import"./reason-parts-DJ6yU_Kx.js";import"./useCollapsiblePanel-ynigV4Jb.js";import"./useTransitionStatus-DtgshQTz.js";import"./useAnimationFrame-DhG3GlBo.js";import"./useOnMount-CNo1-Rxv.js";import"./formatErrorMessage-ChoxhDD1.js";import"./addEventListener-C7Nm7Zds.js";import"./useTimeout-D_AVHOK7.js";import"./useValueAsRef-B52oWguO.js";import"./useOpenChangeComplete-DJzH64cT.js";import"./index-EhnpiE3I.js";import"./index-BLA9hec2.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useButton-u_f0FtJ1.js";import"./RadioIndicator-BE-UC9Nv.js";import"./composite-DrRmP47D.js";import"./CompositeRoot-MGRYoFWf.js";import"./isElementDisabled-CwHw_lZC.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./DirectionContext--eRjRrIC.js";import"./useLabelableId-D4lmm_7V.js";import"./useValueChanged-PJHAD-Tr.js";import"./visuallyHidden-BsIGJQ4u.js";import"./CompositeItem-DRh-n027.js";import"./useCompositeItem-BT2ZP33l.js";import"./FieldItemContext-h3sJuOKw.js";import"./useAriaLabelledBy-DbDA4Fz0.js";import"./serializeValue-B8e3iXO-.js";import"./radio-group-Bfjg4rcC.js";/* empty css                 */import"./check-RIguMvIS.js";import"./circle-CAxveVKJ.js";const{expect:r,fn:c,userEvent:u,within:d}=__STORYBOOK_MODULE_TEST__;function h(e){const[t,s]=m.useState(e.value);return i.jsx(p,{defaultOpen:[e.sectionValue],children:i.jsx(l,{...e,value:t,onValueChange:n=>{s(n),e.onValueChange(n)}})})}const me={title:"Design System Package/Filtering/Single Choice Filter",component:l,args:{sectionValue:"owner",title:"Owner",options:[{value:"all",label:"All"},{value:"mine",label:"Mine"},{value:"shared",label:"Shared with me"}],value:"all",defaultValue:"all",onValueChange:c(),labels:{clear:"Clear",clearFilter:e=>`Clear ${e} filter`}},render:e=>i.jsx(h,{...e},e.value),parameters:{docs:{description:{component:"Use a single-choice sidebar filter when exactly one option stays selected. The default counts as zero. Selecting any other option adds one active filter with the option label as its summary. Clear restores the default. The host supplies labels, option values and query behavior."}}}},a={},o={args:{value:"shared"},play:async({canvasElement:e})=>{const t=d(e);await r(t.getByRole("radio",{name:"Shared with me"})).toBeChecked(),await u.click(t.getByRole("button",{name:"Clear Owner filter"})),await r(t.getByRole("radio",{name:"All"})).toBeChecked(),await r(t.getByRole("button",{name:"Owner"})).toHaveFocus()}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:"{}",...a.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
