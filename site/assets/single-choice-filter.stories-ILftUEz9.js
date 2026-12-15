import{j as i,r as m}from"./iframe-q0WhMuJd.js";import{S as l,F as p}from"./single-choice-filter-CTYxNiOm.js";import"./preload-helper-PPVm8Dsz.js";import"./active-filters-D597QM-i.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./chevron-down-ClV1moSk.js";import"./createLucideIcon-B6Bqyevd.js";import"./AccordionPanel-BsYafLYx.js";import"./useControlled-DeuBmxKT.js";import"./useIsoLayoutEffect-ZAIUo9gj.js";import"./useRenderElement-BNez6mGm.js";import"./CompositeList-lisMs2Xt.js";import"./useCompositeListItem-C_eY4fSd.js";import"./useBaseUiId-Ba44lrUY.js";import"./reason-parts-BApRw-7F.js";import"./useCollapsiblePanel-Bw1bx7Ff.js";import"./useTransitionStatus-BCZCHHV2.js";import"./useAnimationFrame-BMx7XtIl.js";import"./useOnMount-D_fyzMOM.js";import"./formatErrorMessage-ChoxhDD1.js";import"./addEventListener-C7Nm7Zds.js";import"./useTimeout-h-atwNiu.js";import"./useValueAsRef-DqQEw2Jk.js";import"./useOpenChangeComplete-DFI2w5Ja.js";import"./index-CQNygJfV.js";import"./index-BM6qMXs5.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useButton-BE9lIOfk.js";import"./RadioGroup-CNi4q1_S.js";import"./visuallyHidden-BsIGJQ4u.js";import"./useSetFieldFocused-Bx3ybpUn.js";import"./CompositeRoot-nougxDfE.js";import"./isElementDisabled-CwHw_lZC.js";import"./composite-DrRmP47D.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./DirectionContext-kptREd4i.js";import"./CompositeItem-Bf4KiNR1.js";import"./useCompositeItem-CW2nQZhe.js";import"./FieldItemContext-j4yOvyBR.js";import"./useAriaLabelledBy-C7MCDLv-.js";import"./serializeValue-B8e3iXO-.js";import"./useValueChanged-B-E6eZMM.js";import"./radio-group-DSh0GBC3.js";/* empty css                 */import"./check-BM14j_Kz.js";import"./circle-DAZF7dxA.js";import"./RadioIndicator-BRnsGZ0H.js";const{expect:r,fn:c,userEvent:u,within:d}=__STORYBOOK_MODULE_TEST__;function h(e){const[t,s]=m.useState(e.value);return i.jsx(p,{defaultOpen:[e.sectionValue],children:i.jsx(l,{...e,value:t,onValueChange:n=>{s(n),e.onValueChange(n)}})})}const pe={title:"Design System Package/Filtering/Single Choice Filter",component:l,args:{sectionValue:"owner",title:"Owner",options:[{value:"all",label:"All"},{value:"mine",label:"Mine"},{value:"shared",label:"Shared with me"}],value:"all",defaultValue:"all",onValueChange:c(),labels:{clear:"Clear",clearFilter:e=>`Clear ${e} filter`}},render:e=>i.jsx(h,{...e},e.value),parameters:{docs:{description:{component:"Use a single-choice sidebar filter when exactly one option stays selected. The default counts as zero. Selecting any other option adds one active filter with the option label as its summary. Clear restores the default. The host supplies labels, option values and query behavior."}}}},o={},a={args:{value:"shared"},play:async({canvasElement:e})=>{const t=d(e);await r(t.getByRole("radio",{name:"Shared with me"})).toBeChecked(),await u.click(t.getByRole("button",{name:"Clear Owner filter"})),await r(t.getByRole("radio",{name:"All"})).toBeChecked(),await r(t.getByRole("button",{name:"Owner"})).toHaveFocus()}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:"{}",...o.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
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
