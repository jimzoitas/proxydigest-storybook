import{j as i,r as m}from"./iframe-DdmS-fNz.js";import{S as l,F as p}from"./single-choice-filter-DL7zh6Mw.js";import"./preload-helper-PPVm8Dsz.js";import"./active-filters-BcoQGM0O.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./chevron-down-D1wPqpVw.js";import"./createLucideIcon-sZc0XTcT.js";import"./AccordionPanel-DxDdvwi0.js";import"./useControlled-C0KEhUbQ.js";import"./useIsoLayoutEffect-nsFW-ifx.js";import"./useRenderElement-BMpJ4-5r.js";import"./CompositeList-Dt3fHjc_.js";import"./useCompositeListItem-DE_lbDqt.js";import"./useBaseUiId-B7-HydOK.js";import"./reason-parts-DEDLZVwP.js";import"./useCollapsiblePanel-zNoiL-1D.js";import"./useTransitionStatus-rFGGVKUU.js";import"./useAnimationFrame-BxQCaqRs.js";import"./useOnMount--sR7I9EZ.js";import"./formatErrorMessage-ChoxhDD1.js";import"./addEventListener-C7Nm7Zds.js";import"./useTimeout-DwSALQWL.js";import"./useValueAsRef-owg3GzKX.js";import"./useOpenChangeComplete-DnMIqHce.js";import"./index-BrZxfEcW.js";import"./index-9ewbYbSk.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useButton-BXd4vNVj.js";import"./RadioGroup-Dt0sfrQ7.js";import"./visuallyHidden-BsIGJQ4u.js";import"./CompositeRoot-CZt6af-q.js";import"./isElementDisabled-CwHw_lZC.js";import"./composite-DrRmP47D.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./DirectionContext-YCngWWIw.js";import"./CompositeItem-BkTg_OP5.js";import"./useCompositeItem-DoxRFD2-.js";import"./useSetFieldFocused-DgdPNaW6.js";import"./FieldItemContext-n_JVi0QJ.js";import"./useAriaLabelledBy-tNj3VbmE.js";import"./serializeValue-B8e3iXO-.js";import"./useValueChanged-Caa-4-pt.js";import"./radio-group-Cf5rbKzJ.js";/* empty css                 */import"./check-B0cQwKHL.js";import"./circle-C1Gxx50Z.js";const{expect:r,fn:c,userEvent:u,within:d}=__STORYBOOK_MODULE_TEST__;function h(e){const[t,s]=m.useState(e.value);return i.jsx(p,{defaultOpen:[e.sectionValue],children:i.jsx(l,{...e,value:t,onValueChange:n=>{s(n),e.onValueChange(n)}})})}const me={title:"Design System Package/Filtering/Single Choice Filter",component:l,args:{sectionValue:"owner",title:"Owner",options:[{value:"all",label:"All"},{value:"mine",label:"Mine"},{value:"shared",label:"Shared with me"}],value:"all",defaultValue:"all",onValueChange:c(),labels:{clear:"Clear",clearFilter:e=>`Clear ${e} filter`}},render:e=>i.jsx(h,{...e},e.value),parameters:{docs:{description:{component:"Use a single-choice sidebar filter when exactly one option stays selected. The default counts as zero. Selecting any other option adds one active filter with the option label as its summary. Clear restores the default. The host supplies labels, option values and query behavior."}}}},a={},o={args:{value:"shared"},play:async({canvasElement:e})=>{const t=d(e);await r(t.getByRole("radio",{name:"Shared with me"})).toBeChecked(),await u.click(t.getByRole("button",{name:"Clear Owner filter"})),await r(t.getByRole("radio",{name:"All"})).toBeChecked(),await r(t.getByRole("button",{name:"Owner"})).toHaveFocus()}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:"{}",...a.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
