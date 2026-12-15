import{j as i,r as m}from"./iframe-EhZ2EXND.js";import{S as l,F as p}from"./single-choice-filter-oipgE0ha.js";import"./preload-helper-PPVm8Dsz.js";import"./active-filters-D0J2hhiC.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./chevron-down-C-ESw2xx.js";import"./createLucideIcon-BnKsvRgh.js";import"./AccordionPanel-Cd4kfsQG.js";import"./useControlled-CeOk_cwI.js";import"./useIsoLayoutEffect-D2stK-Tz.js";import"./useRenderElement-C2ZhU_H_.js";import"./CompositeList-DNnlCa87.js";import"./useCompositeListItem-Bdf36Wjn.js";import"./useBaseUiId-DOk-gDSu.js";import"./reason-parts-d16WPuxj.js";import"./useCollapsiblePanel-DMTj0XtG.js";import"./useTransitionStatus-BqHFLrUV.js";import"./useAnimationFrame-eh4myq2r.js";import"./useOnMount-DXWZEn5k.js";import"./formatErrorMessage-ChoxhDD1.js";import"./addEventListener-C7Nm7Zds.js";import"./useTimeout-DtXaRXCc.js";import"./useValueAsRef-DOE9wSPE.js";import"./useOpenChangeComplete-DaYkeSFx.js";import"./index-O8OuFb0B.js";import"./index-D-Wgo6up.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useButton-Byj8YCa6.js";import"./RadioGroup-ByBwjCI5.js";import"./visuallyHidden-BsIGJQ4u.js";import"./useSetFieldFocused-BY2Xg4Tp.js";import"./CompositeRoot-CwgnpHM0.js";import"./isElementDisabled-CwHw_lZC.js";import"./composite-DrRmP47D.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./DirectionContext-DuKD887B.js";import"./CompositeItem-DuKx5s4G.js";import"./useCompositeItem-DcTVvmne.js";import"./FieldItemContext-CLjyMc-0.js";import"./useAriaLabelledBy-ntS0_rvJ.js";import"./serializeValue-B8e3iXO-.js";import"./useValueChanged-CfK0CWse.js";import"./radio-group-D8cqge3r.js";/* empty css                 */import"./check-CcoHfIvb.js";import"./circle-BoC_9S7Q.js";import"./RadioIndicator-BI5ye-v_.js";const{expect:r,fn:c,userEvent:u,within:d}=__STORYBOOK_MODULE_TEST__;function h(e){const[t,s]=m.useState(e.value);return i.jsx(p,{defaultOpen:[e.sectionValue],children:i.jsx(l,{...e,value:t,onValueChange:n=>{s(n),e.onValueChange(n)}})})}const pe={title:"Design System Package/Filtering/Single Choice Filter",component:l,args:{sectionValue:"owner",title:"Owner",options:[{value:"all",label:"All"},{value:"mine",label:"Mine"},{value:"shared",label:"Shared with me"}],value:"all",defaultValue:"all",onValueChange:c(),labels:{clear:"Clear",clearFilter:e=>`Clear ${e} filter`}},render:e=>i.jsx(h,{...e},e.value),parameters:{docs:{description:{component:"Use a single-choice sidebar filter when exactly one option stays selected. The default counts as zero. Selecting any other option adds one active filter with the option label as its summary. Clear restores the default. The host supplies labels, option values and query behavior."}}}},o={},a={args:{value:"shared"},play:async({canvasElement:e})=>{const t=d(e);await r(t.getByRole("radio",{name:"Shared with me"})).toBeChecked(),await u.click(t.getByRole("button",{name:"Clear Owner filter"})),await r(t.getByRole("radio",{name:"All"})).toBeChecked(),await r(t.getByRole("button",{name:"Owner"})).toHaveFocus()}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:"{}",...o.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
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
