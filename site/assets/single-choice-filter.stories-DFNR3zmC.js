import{j as i,r as m}from"./iframe-C_NajCmv.js";import{S as l,F as p}from"./single-choice-filter-a3y8hMv5.js";import"./preload-helper-PPVm8Dsz.js";import"./active-filters-Crw4bLcB.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./chevron-down-CjH_bgPB.js";import"./createLucideIcon-ByL-zeXo.js";import"./AccordionPanel-jT2iWUVx.js";import"./useControlled-DNtk2p5N.js";import"./useIsoLayoutEffect-Bj64rDrn.js";import"./useRenderElement-Oky_yZGk.js";import"./CompositeList-BSdsNehq.js";import"./useCompositeListItem-LJxCZtbT.js";import"./useBaseUiId-D_BajZXG.js";import"./reason-parts-j7CBh-oR.js";import"./useCollapsiblePanel-xYi1Gj9-.js";import"./useTransitionStatus-C31eigT1.js";import"./useAnimationFrame-Bz7C0rTf.js";import"./useOnMount-C2vAr-ka.js";import"./formatErrorMessage-ChoxhDD1.js";import"./addEventListener-C7Nm7Zds.js";import"./useTimeout-D1FrifUv.js";import"./useValueAsRef-QHKzMfH4.js";import"./useOpenChangeComplete-Dh_an8cN.js";import"./index-CS6ffT-t.js";import"./index-VV9ZD8Pt.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useButton-BfMGQ_qT.js";import"./RadioGroup-DmFhtNzk.js";import"./visuallyHidden-BsIGJQ4u.js";import"./useSetFieldFocused-DTkq8-tc.js";import"./CompositeRoot-C9SMKeec.js";import"./isElementDisabled-CwHw_lZC.js";import"./composite-DrRmP47D.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./DirectionContext-sU5yFv96.js";import"./CompositeItem-CZoa-JJ1.js";import"./useCompositeItem-DbynnW85.js";import"./FieldItemContext-bPtK5pQV.js";import"./useAriaLabelledBy-CYaL7n7e.js";import"./serializeValue-B8e3iXO-.js";import"./useValueChanged-Ckbowpbr.js";import"./radio-group-C-7rRC7R.js";/* empty css                 */import"./check-BrgJQX22.js";import"./circle-Dbim8Hlp.js";import"./RadioIndicator-hx_MTq0v.js";const{expect:r,fn:c,userEvent:u,within:d}=__STORYBOOK_MODULE_TEST__;function h(e){const[t,s]=m.useState(e.value);return i.jsx(p,{defaultOpen:[e.sectionValue],children:i.jsx(l,{...e,value:t,onValueChange:n=>{s(n),e.onValueChange(n)}})})}const pe={title:"Design System Package/Filtering/Single Choice Filter",component:l,args:{sectionValue:"owner",title:"Owner",options:[{value:"all",label:"All"},{value:"mine",label:"Mine"},{value:"shared",label:"Shared with me"}],value:"all",defaultValue:"all",onValueChange:c(),labels:{clear:"Clear",clearFilter:e=>`Clear ${e} filter`}},render:e=>i.jsx(h,{...e},e.value),parameters:{docs:{description:{component:"Use a single-choice sidebar filter when exactly one option stays selected. The default counts as zero. Selecting any other option adds one active filter with the option label as its summary. Clear restores the default. The host supplies labels, option values and query behavior."}}}},o={},a={args:{value:"shared"},play:async({canvasElement:e})=>{const t=d(e);await r(t.getByRole("radio",{name:"Shared with me"})).toBeChecked(),await u.click(t.getByRole("button",{name:"Clear Owner filter"})),await r(t.getByRole("radio",{name:"All"})).toBeChecked(),await r(t.getByRole("button",{name:"Owner"})).toHaveFocus()}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:"{}",...o.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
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
