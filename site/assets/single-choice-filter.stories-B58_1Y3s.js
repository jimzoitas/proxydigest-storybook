import{j as i,r as m}from"./iframe-jv1RVk8K.js";import{S as l,F as p}from"./single-choice-filter-D7zPdTWO.js";import"./preload-helper-PPVm8Dsz.js";import"./active-filters-t4mHy5Z9.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./chevron-down-DEK6m2aj.js";import"./createLucideIcon-SHkVSDFP.js";import"./AccordionPanel-Brk4pl4h.js";import"./useControlled-C8426euX.js";import"./useIsoLayoutEffect-Cazu_NCG.js";import"./useRenderElement-DVMNZezY.js";import"./CompositeList-RZDLmW8H.js";import"./useCompositeListItem-BEaXB2um.js";import"./useBaseUiId-CqqwLf6j.js";import"./reason-parts-gfPtZQHB.js";import"./useCollapsiblePanel-CdgTDn97.js";import"./useTransitionStatus-D1cWgm0N.js";import"./useAnimationFrame-B5nNrgfE.js";import"./useOnMount-DjQ6ytR7.js";import"./formatErrorMessage-ChoxhDD1.js";import"./addEventListener-C7Nm7Zds.js";import"./useTimeout-Bymt7yvz.js";import"./useValueAsRef-CviKAiOV.js";import"./useOpenChangeComplete-CFXWJB2c.js";import"./index-DG1BBOdK.js";import"./index-Cnpv8x0v.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useButton-BTNRpA-9.js";import"./RadioGroup-DAZxecL2.js";import"./visuallyHidden-BsIGJQ4u.js";import"./useSetFieldFocused-Dcdg1QqN.js";import"./CompositeRoot-eTL7F2So.js";import"./isElementDisabled-CwHw_lZC.js";import"./composite-DrRmP47D.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./DirectionContext-CJ8f5_-p.js";import"./CompositeItem-QiPM2Vu9.js";import"./useCompositeItem-BraL4gyK.js";import"./FieldItemContext-sxRPT6Xd.js";import"./useAriaLabelledBy-CVRM1ubL.js";import"./serializeValue-B8e3iXO-.js";import"./useValueChanged-B7EjYNKX.js";import"./radio-group-BDXnkU5K.js";/* empty css                 */import"./check-Coq1AgQ1.js";import"./circle-4OL69cT6.js";import"./RadioIndicator-Dpz3bVkl.js";const{expect:r,fn:c,userEvent:u,within:d}=__STORYBOOK_MODULE_TEST__;function h(e){const[t,s]=m.useState(e.value);return i.jsx(p,{defaultOpen:[e.sectionValue],children:i.jsx(l,{...e,value:t,onValueChange:n=>{s(n),e.onValueChange(n)}})})}const pe={title:"Design System Package/Filtering/Single Choice Filter",component:l,args:{sectionValue:"owner",title:"Owner",options:[{value:"all",label:"All"},{value:"mine",label:"Mine"},{value:"shared",label:"Shared with me"}],value:"all",defaultValue:"all",onValueChange:c(),labels:{clear:"Clear",clearFilter:e=>`Clear ${e} filter`}},render:e=>i.jsx(h,{...e},e.value),parameters:{docs:{description:{component:"Use a single-choice sidebar filter when exactly one option stays selected. The default counts as zero. Selecting any other option adds one active filter with the option label as its summary. Clear restores the default. The host supplies labels, option values and query behavior."}}}},o={},a={args:{value:"shared"},play:async({canvasElement:e})=>{const t=d(e);await r(t.getByRole("radio",{name:"Shared with me"})).toBeChecked(),await u.click(t.getByRole("button",{name:"Clear Owner filter"})),await r(t.getByRole("radio",{name:"All"})).toBeChecked(),await r(t.getByRole("button",{name:"Owner"})).toHaveFocus()}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:"{}",...o.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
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
