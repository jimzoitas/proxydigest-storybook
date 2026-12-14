import{j as i,r as m}from"./iframe-i6MhiFmr.js";import{S as l,F as p}from"./single-choice-filter-MY2CRTT2.js";import"./preload-helper-PPVm8Dsz.js";import"./active-filters-DS3sKq3g.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./chevron-down-1_G9d_wZ.js";import"./createLucideIcon-B0jLMITO.js";import"./AccordionPanel-BTufhfPw.js";import"./useControlled-DS_YlGlY.js";import"./useIsoLayoutEffect-qt-2j0HM.js";import"./useRenderElement-DEUxJ01l.js";import"./CompositeList-DetBHp-D.js";import"./useCompositeListItem-D3F5zxWy.js";import"./useBaseUiId-CQxdFwWv.js";import"./reason-parts-SzwBIZPd.js";import"./useCollapsiblePanel-DX55HiJZ.js";import"./useTransitionStatus-BNVEEc9Q.js";import"./useAnimationFrame-BbYp5k4A.js";import"./useOnMount-B3WsoRBk.js";import"./formatErrorMessage-ChoxhDD1.js";import"./addEventListener-C7Nm7Zds.js";import"./useTimeout-COJ1QIy3.js";import"./useValueAsRef-BWz2dVya.js";import"./useOpenChangeComplete-DODbWNlg.js";import"./index-BAMbBy-A.js";import"./index-C-_TaBGm.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useButton-I8cm330z.js";import"./RadioGroup-Cyor3b4i.js";import"./visuallyHidden-BsIGJQ4u.js";import"./useSetFieldFocused-C_pAfgA5.js";import"./CompositeRoot-Cf2xoPZ3.js";import"./isElementDisabled-CwHw_lZC.js";import"./composite-DrRmP47D.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./DirectionContext-DA4HGf3-.js";import"./CompositeItem-B-idoFjj.js";import"./useCompositeItem-C63ECogV.js";import"./FieldItemContext-BmnqlTxJ.js";import"./useAriaLabelledBy-QmrS2FWu.js";import"./serializeValue-B8e3iXO-.js";import"./useValueChanged-C9B2t9SU.js";import"./radio-group-4bAY-V1r.js";/* empty css                 */import"./check-4Wya3u96.js";import"./circle-BhPVtg9Q.js";import"./RadioIndicator-nRy-4qpk.js";const{expect:r,fn:c,userEvent:u,within:d}=__STORYBOOK_MODULE_TEST__;function h(e){const[t,s]=m.useState(e.value);return i.jsx(p,{defaultOpen:[e.sectionValue],children:i.jsx(l,{...e,value:t,onValueChange:n=>{s(n),e.onValueChange(n)}})})}const pe={title:"Design System Package/Filtering/Single Choice Filter",component:l,args:{sectionValue:"owner",title:"Owner",options:[{value:"all",label:"All"},{value:"mine",label:"Mine"},{value:"shared",label:"Shared with me"}],value:"all",defaultValue:"all",onValueChange:c(),labels:{clear:"Clear",clearFilter:e=>`Clear ${e} filter`}},render:e=>i.jsx(h,{...e},e.value),parameters:{docs:{description:{component:"Use a single-choice sidebar filter when exactly one option stays selected. The default counts as zero. Selecting any other option adds one active filter with the option label as its summary. Clear restores the default. The host supplies labels, option values and query behavior."}}}},o={},a={args:{value:"shared"},play:async({canvasElement:e})=>{const t=d(e);await r(t.getByRole("radio",{name:"Shared with me"})).toBeChecked(),await u.click(t.getByRole("button",{name:"Clear Owner filter"})),await r(t.getByRole("radio",{name:"All"})).toBeChecked(),await r(t.getByRole("button",{name:"Owner"})).toHaveFocus()}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:"{}",...o.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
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
