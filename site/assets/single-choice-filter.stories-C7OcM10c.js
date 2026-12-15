import{j as i,r as m}from"./iframe-DqNC_tlw.js";import{S as l,F as p}from"./single-choice-filter-eqZlVJsy.js";import"./preload-helper-PPVm8Dsz.js";import"./active-filters-Bx1aCtDP.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./chevron-down-DPNI6wn5.js";import"./createLucideIcon-BppfebZd.js";import"./AccordionPanel-DC_1FdqA.js";import"./useControlled-DDqVFbsE.js";import"./useIsoLayoutEffect-EzCssmyF.js";import"./useRenderElement-CcpAQ9aQ.js";import"./CompositeList-Cw-Q4duq.js";import"./useCompositeListItem-C6co_5Jl.js";import"./useBaseUiId-CuZkhRxE.js";import"./reason-parts-CM5T-c6A.js";import"./useCollapsiblePanel-Co18N2eT.js";import"./useTransitionStatus-BUYQvmnA.js";import"./useAnimationFrame-BIUgbLzP.js";import"./useOnMount-BqYqLAen.js";import"./formatErrorMessage-ChoxhDD1.js";import"./addEventListener-C7Nm7Zds.js";import"./useTimeout-B-OZUzqg.js";import"./useValueAsRef-DOFESRJM.js";import"./useOpenChangeComplete-c0epT2Oe.js";import"./index-B4zIzd6z.js";import"./index-DkcQbpoe.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useButton-BWIwkOKy.js";import"./RadioGroup-CT8qfdL4.js";import"./visuallyHidden-BsIGJQ4u.js";import"./useSetFieldFocused-Ch-eCGNR.js";import"./CompositeRoot-BTuwWGOg.js";import"./isElementDisabled-CwHw_lZC.js";import"./composite-DrRmP47D.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./DirectionContext-isFc8ise.js";import"./CompositeItem-B8hwXAYB.js";import"./useCompositeItem-BvyR8hvO.js";import"./FieldItemContext-DLF_0nWg.js";import"./useAriaLabelledBy-CKRXIqe8.js";import"./serializeValue-B8e3iXO-.js";import"./useValueChanged-CuUG9eYr.js";import"./radio-group-DOvjw6b_.js";/* empty css                 */import"./check-DsRhI8Gh.js";import"./circle-BiBi5OSM.js";import"./RadioIndicator-CI7CkeL4.js";const{expect:r,fn:c,userEvent:u,within:d}=__STORYBOOK_MODULE_TEST__;function h(e){const[t,s]=m.useState(e.value);return i.jsx(p,{defaultOpen:[e.sectionValue],children:i.jsx(l,{...e,value:t,onValueChange:n=>{s(n),e.onValueChange(n)}})})}const pe={title:"Design System Package/Filtering/Single Choice Filter",component:l,args:{sectionValue:"owner",title:"Owner",options:[{value:"all",label:"All"},{value:"mine",label:"Mine"},{value:"shared",label:"Shared with me"}],value:"all",defaultValue:"all",onValueChange:c(),labels:{clear:"Clear",clearFilter:e=>`Clear ${e} filter`}},render:e=>i.jsx(h,{...e},e.value),parameters:{docs:{description:{component:"Use a single-choice sidebar filter when exactly one option stays selected. The default counts as zero. Selecting any other option adds one active filter with the option label as its summary. Clear restores the default. The host supplies labels, option values and query behavior."}}}},o={},a={args:{value:"shared"},play:async({canvasElement:e})=>{const t=d(e);await r(t.getByRole("radio",{name:"Shared with me"})).toBeChecked(),await u.click(t.getByRole("button",{name:"Clear Owner filter"})),await r(t.getByRole("radio",{name:"All"})).toBeChecked(),await r(t.getByRole("button",{name:"Owner"})).toHaveFocus()}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:"{}",...o.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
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
