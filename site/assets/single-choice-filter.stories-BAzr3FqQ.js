import{j as i,r as m}from"./iframe-D7ecLITh.js";import{S as l,F as p}from"./single-choice-filter-CyC91vVg.js";import"./preload-helper-PPVm8Dsz.js";import"./active-filters-D2Q6Q4p6.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./chevron-down-tc1sEIjr.js";import"./createLucideIcon-DA5lIqZ3.js";import"./AccordionPanel-Bcs1KfXN.js";import"./useControlled-jYx4KNm_.js";import"./useIsoLayoutEffect-pwCGSsOl.js";import"./useRenderElement-COqxEoAy.js";import"./CompositeList-BVWJ3pvN.js";import"./useCompositeListItem-CL2HwsE4.js";import"./useBaseUiId-D-slDWIh.js";import"./reason-parts-CsFx4ohV.js";import"./useCollapsiblePanel-C5YhK5HR.js";import"./useTransitionStatus-BofVJ6XF.js";import"./useAnimationFrame-B-M0PJfd.js";import"./useOnMount-CcLGciUo.js";import"./formatErrorMessage-ChoxhDD1.js";import"./addEventListener-C7Nm7Zds.js";import"./useTimeout-Dq9HftfN.js";import"./useValueAsRef-DWyCF8tY.js";import"./useOpenChangeComplete-TnWe1FSH.js";import"./index-HZJ1lKLR.js";import"./index-CA8a-HDo.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useButton-CRZ_FgHV.js";import"./RadioGroup-CMUN6wtj.js";import"./visuallyHidden-BsIGJQ4u.js";import"./useSetFieldFocused-KS-0np9d.js";import"./CompositeRoot-DO7oe91l.js";import"./isElementDisabled-CwHw_lZC.js";import"./composite-DrRmP47D.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./DirectionContext-LABnY9jb.js";import"./CompositeItem-CiMdzUg5.js";import"./useCompositeItem-43eVmwVD.js";import"./FieldItemContext-f7WWhTQT.js";import"./useAriaLabelledBy-DiNczj2l.js";import"./serializeValue-B8e3iXO-.js";import"./useValueChanged-OFY3pa5G.js";import"./radio-group-DZg5UiYM.js";/* empty css                 */import"./check-CqCtNlm4.js";import"./circle-kPJ81VrM.js";import"./RadioIndicator-B774aaZv.js";const{expect:r,fn:c,userEvent:u,within:d}=__STORYBOOK_MODULE_TEST__;function h(e){const[t,s]=m.useState(e.value);return i.jsx(p,{defaultOpen:[e.sectionValue],children:i.jsx(l,{...e,value:t,onValueChange:n=>{s(n),e.onValueChange(n)}})})}const pe={title:"Design System Package/Filtering/Single Choice Filter",component:l,args:{sectionValue:"owner",title:"Owner",options:[{value:"all",label:"All"},{value:"mine",label:"Mine"},{value:"shared",label:"Shared with me"}],value:"all",defaultValue:"all",onValueChange:c(),labels:{clear:"Clear",clearFilter:e=>`Clear ${e} filter`}},render:e=>i.jsx(h,{...e},e.value),parameters:{docs:{description:{component:"Use a single-choice sidebar filter when exactly one option stays selected. The default counts as zero. Selecting any other option adds one active filter with the option label as its summary. Clear restores the default. The host supplies labels, option values and query behavior."}}}},o={},a={args:{value:"shared"},play:async({canvasElement:e})=>{const t=d(e);await r(t.getByRole("radio",{name:"Shared with me"})).toBeChecked(),await u.click(t.getByRole("button",{name:"Clear Owner filter"})),await r(t.getByRole("radio",{name:"All"})).toBeChecked(),await r(t.getByRole("button",{name:"Owner"})).toHaveFocus()}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:"{}",...o.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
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
