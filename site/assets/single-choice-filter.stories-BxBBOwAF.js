import{j as i,r as m}from"./iframe-C8-gJaEX.js";import{S as l,F as p}from"./single-choice-filter-B5RR0Y5T.js";import"./preload-helper-PPVm8Dsz.js";import"./active-filters-BIqpu2I-.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./chevron-down-B6cFB8Ga.js";import"./createLucideIcon-8jEwiKCC.js";import"./AccordionPanel-Dpv49BI0.js";import"./useControlled-B2KuxWTF.js";import"./useIsoLayoutEffect-DfSILjYj.js";import"./useRenderElement-B1a987xY.js";import"./CompositeList-DsqYwirn.js";import"./useCompositeListItem-B62vAZ1N.js";import"./useBaseUiId-DoaJYOxc.js";import"./reason-parts-DGgv2k_x.js";import"./useCollapsiblePanel-DoI3nmaM.js";import"./useTransitionStatus-igc8mYTs.js";import"./useAnimationFrame-C91Kt0Oq.js";import"./useOnMount-DbkGkVlj.js";import"./formatErrorMessage-ChoxhDD1.js";import"./addEventListener-C7Nm7Zds.js";import"./useTimeout-x_5MXzUm.js";import"./useValueAsRef-Br9c4tah.js";import"./useOpenChangeComplete-BYy_H8Dt.js";import"./index-CY1VfF92.js";import"./index-DWnbFTBu.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useButton-B-Jk93wF.js";import"./RadioGroup-D63jNvJR.js";import"./visuallyHidden-BsIGJQ4u.js";import"./useSetFieldFocused-C2LDFymF.js";import"./CompositeRoot-D7zhhbe2.js";import"./isElementDisabled-CwHw_lZC.js";import"./composite-DrRmP47D.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./DirectionContext-BNuQJnqc.js";import"./CompositeItem-DLoyspGo.js";import"./useCompositeItem-BAeUO2_r.js";import"./FieldItemContext-BWc6H-jf.js";import"./useAriaLabelledBy-DV8VZTNM.js";import"./serializeValue-B8e3iXO-.js";import"./useValueChanged-C8rstfQA.js";import"./radio-group-BvUkO3wV.js";/* empty css                 */import"./check-BJrQ-w9e.js";import"./circle-kwIFdeP6.js";import"./RadioIndicator-DXjx__9T.js";const{expect:r,fn:c,userEvent:u,within:d}=__STORYBOOK_MODULE_TEST__;function h(e){const[t,s]=m.useState(e.value);return i.jsx(p,{defaultOpen:[e.sectionValue],children:i.jsx(l,{...e,value:t,onValueChange:n=>{s(n),e.onValueChange(n)}})})}const pe={title:"Design System Package/Filtering/Single Choice Filter",component:l,args:{sectionValue:"owner",title:"Owner",options:[{value:"all",label:"All"},{value:"mine",label:"Mine"},{value:"shared",label:"Shared with me"}],value:"all",defaultValue:"all",onValueChange:c(),labels:{clear:"Clear",clearFilter:e=>`Clear ${e} filter`}},render:e=>i.jsx(h,{...e},e.value),parameters:{docs:{description:{component:"Use a single-choice sidebar filter when exactly one option stays selected. The default counts as zero. Selecting any other option adds one active filter with the option label as its summary. Clear restores the default. The host supplies labels, option values and query behavior."}}}},o={},a={args:{value:"shared"},play:async({canvasElement:e})=>{const t=d(e);await r(t.getByRole("radio",{name:"Shared with me"})).toBeChecked(),await u.click(t.getByRole("button",{name:"Clear Owner filter"})),await r(t.getByRole("radio",{name:"All"})).toBeChecked(),await r(t.getByRole("button",{name:"Owner"})).toHaveFocus()}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:"{}",...o.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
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
