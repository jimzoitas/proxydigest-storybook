import{j as i,r as m}from"./iframe-C26-25S-.js";import{S as l,F as p}from"./single-choice-filter-DYIiAvY7.js";import"./preload-helper-PPVm8Dsz.js";import"./active-filters-HIvTMcf3.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./chevron-down-D2F6toss.js";import"./createLucideIcon-BtPp-p-H.js";import"./AccordionPanel-DRcgyEMc.js";import"./useControlled-BgXTghtV.js";import"./useIsoLayoutEffect-CKDWqpnr.js";import"./useRenderElement-Bm0Spjix.js";import"./CompositeList-DeaNdmeR.js";import"./useCompositeListItem-DmbmC4l_.js";import"./useBaseUiId-BhyGBUEF.js";import"./reason-parts-BLBVi0mF.js";import"./useCollapsiblePanel-DqMe7FEL.js";import"./useTransitionStatus-DsJN3Gdf.js";import"./useAnimationFrame-DpF_DIsc.js";import"./useOnMount-m9N4V7MD.js";import"./formatErrorMessage-ChoxhDD1.js";import"./addEventListener-C7Nm7Zds.js";import"./useTimeout-Bf5Ku9b_.js";import"./useValueAsRef-CQ53fQKp.js";import"./useOpenChangeComplete-Cdk28yVx.js";import"./index-ChId7KgD.js";import"./index-CV_IvwH7.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useButton-DODLIvun.js";import"./RadioIndicator-CLLEscDE.js";import"./composite-DrRmP47D.js";import"./CompositeRoot-DNjTeW5L.js";import"./isElementDisabled-CwHw_lZC.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./DirectionContext-DF00JtNq.js";import"./useSetFieldFocused-BVA61CSA.js";import"./useValueChanged-fO7LCXOJ.js";import"./visuallyHidden-BsIGJQ4u.js";import"./CompositeItem-DDDbSXwt.js";import"./useCompositeItem-Bm2KbwxU.js";import"./FieldItemContext-gT4v0poM.js";import"./useAriaLabelledBy-BgRhRn7g.js";import"./serializeValue-B8e3iXO-.js";import"./radio-group-DE0vSNmW.js";/* empty css                 */import"./check-Bjmqgy_P.js";import"./circle-BZsBstJo.js";const{expect:r,fn:c,userEvent:u,within:d}=__STORYBOOK_MODULE_TEST__;function h(e){const[t,s]=m.useState(e.value);return i.jsx(p,{defaultOpen:[e.sectionValue],children:i.jsx(l,{...e,value:t,onValueChange:n=>{s(n),e.onValueChange(n)}})})}const me={title:"Design System Package/Filtering/Single Choice Filter",component:l,args:{sectionValue:"owner",title:"Owner",options:[{value:"all",label:"All"},{value:"mine",label:"Mine"},{value:"shared",label:"Shared with me"}],value:"all",defaultValue:"all",onValueChange:c(),labels:{clear:"Clear",clearFilter:e=>`Clear ${e} filter`}},render:e=>i.jsx(h,{...e},e.value),parameters:{docs:{description:{component:"Use a single-choice sidebar filter when exactly one option stays selected. The default counts as zero. Selecting any other option adds one active filter with the option label as its summary. Clear restores the default. The host supplies labels, option values and query behavior."}}}},a={},o={args:{value:"shared"},play:async({canvasElement:e})=>{const t=d(e);await r(t.getByRole("radio",{name:"Shared with me"})).toBeChecked(),await u.click(t.getByRole("button",{name:"Clear Owner filter"})),await r(t.getByRole("radio",{name:"All"})).toBeChecked(),await r(t.getByRole("button",{name:"Owner"})).toHaveFocus()}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:"{}",...a.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
