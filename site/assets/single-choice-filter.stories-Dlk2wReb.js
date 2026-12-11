import{j as i,r as m}from"./iframe-DYGtioNv.js";import{S as l,F as p}from"./single-choice-filter-CKYm_WjS.js";import"./preload-helper-PPVm8Dsz.js";import"./active-filters-BcPJNdn9.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./chevron-down-C6lFJiyr.js";import"./createLucideIcon-B30igjAy.js";import"./AccordionPanel-UNcZrYm7.js";import"./useControlled-CQKkEWc5.js";import"./useIsoLayoutEffect-BXLmo7rr.js";import"./useRenderElement-DR3yhRnt.js";import"./CompositeList-CHeb6D-K.js";import"./useCompositeListItem-DCSq_mVc.js";import"./useBaseUiId-NKF3W0KO.js";import"./reason-parts-DHJMwsQt.js";import"./useCollapsiblePanel-BzKc0iaM.js";import"./useTransitionStatus-D_J_jPTp.js";import"./useAnimationFrame-BSs2bGIB.js";import"./useOnMount-B-3VP2wt.js";import"./formatErrorMessage-ChoxhDD1.js";import"./addEventListener-C7Nm7Zds.js";import"./useTimeout-Do_ZeejS.js";import"./useValueAsRef-D7f4RCu5.js";import"./useOpenChangeComplete-J8EMYJEZ.js";import"./index-CCW05IfG.js";import"./index-PRhq--oT.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useButton-CZC1Taps.js";import"./RadioIndicator-D8QBYM-c.js";import"./composite-DrRmP47D.js";import"./CompositeRoot-C4tXPjZ9.js";import"./isElementDisabled-CwHw_lZC.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./DirectionContext-2P05GK62.js";import"./useSetFieldFocused-CrNVGihK.js";import"./useValueChanged-MzWuq7IR.js";import"./visuallyHidden-BsIGJQ4u.js";import"./CompositeItem-D8s30gB4.js";import"./useCompositeItem-tvSeadZo.js";import"./FieldItemContext-ExN9mewh.js";import"./useAriaLabelledBy-BdU4LJoH.js";import"./serializeValue-B8e3iXO-.js";import"./radio-group-D4iVZbHs.js";/* empty css                 */import"./check-Bvi6csq7.js";import"./circle-B7qsTIGy.js";const{expect:r,fn:c,userEvent:u,within:d}=__STORYBOOK_MODULE_TEST__;function h(e){const[t,s]=m.useState(e.value);return i.jsx(p,{defaultOpen:[e.sectionValue],children:i.jsx(l,{...e,value:t,onValueChange:n=>{s(n),e.onValueChange(n)}})})}const me={title:"Design System Package/Filtering/Single Choice Filter",component:l,args:{sectionValue:"owner",title:"Owner",options:[{value:"all",label:"All"},{value:"mine",label:"Mine"},{value:"shared",label:"Shared with me"}],value:"all",defaultValue:"all",onValueChange:c(),labels:{clear:"Clear",clearFilter:e=>`Clear ${e} filter`}},render:e=>i.jsx(h,{...e},e.value),parameters:{docs:{description:{component:"Use a single-choice sidebar filter when exactly one option stays selected. The default counts as zero. Selecting any other option adds one active filter with the option label as its summary. Clear restores the default. The host supplies labels, option values and query behavior."}}}},a={},o={args:{value:"shared"},play:async({canvasElement:e})=>{const t=d(e);await r(t.getByRole("radio",{name:"Shared with me"})).toBeChecked(),await u.click(t.getByRole("button",{name:"Clear Owner filter"})),await r(t.getByRole("radio",{name:"All"})).toBeChecked(),await r(t.getByRole("button",{name:"Owner"})).toHaveFocus()}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:"{}",...a.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
