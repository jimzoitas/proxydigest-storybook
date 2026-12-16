import{j as i,r as m}from"./iframe-mtHtdsXJ.js";import{S as l,F as p}from"./single-choice-filter-BBWeuxj8.js";import"./preload-helper-PPVm8Dsz.js";import"./active-filters-BpkTGV-q.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./chevron-down-CjAUhPqY.js";import"./createLucideIcon-n-x7EfcM.js";import"./AccordionPanel-BpYFCbEH.js";import"./useControlled-Bop781Ny.js";import"./useIsoLayoutEffect-YOPPLn9D.js";import"./useRenderElement-CNACO8ma.js";import"./CompositeList-BMobPPzL.js";import"./useCompositeListItem-D-0RSdIL.js";import"./useBaseUiId-DFsSg9c9.js";import"./reason-parts-BfwX6fKt.js";import"./useCollapsiblePanel-iTk5kYNm.js";import"./useTransitionStatus-qXnLxg8m.js";import"./useAnimationFrame-B2byNj0p.js";import"./useOnMount-D3QEy1OR.js";import"./formatErrorMessage-ChoxhDD1.js";import"./addEventListener-C7Nm7Zds.js";import"./useTimeout-CL5bejsV.js";import"./useValueAsRef-zMMU7e3a.js";import"./useOpenChangeComplete-C5r8E8XR.js";import"./index-B8_-sI8r.js";import"./index-BsFdiCrY.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useButton-BMxMO9DA.js";import"./RadioGroup-BndVOwnG.js";import"./visuallyHidden-BsIGJQ4u.js";import"./useSetFieldFocused-B18NzA6O.js";import"./CompositeRoot-Cr1AOm6u.js";import"./isElementDisabled-CwHw_lZC.js";import"./composite-DrRmP47D.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./DirectionContext-C369W_R3.js";import"./CompositeItem-Dm4nx5al.js";import"./useCompositeItem-CHtKv4Ym.js";import"./FieldItemContext-D4AAM1PB.js";import"./useAriaLabelledBy-c7aDfA78.js";import"./serializeValue-B8e3iXO-.js";import"./useValueChanged-BUCZfVAV.js";import"./radio-group-2EGnFXeB.js";/* empty css                 */import"./check-9HvD7wvy.js";import"./circle-Bf8LR_fR.js";import"./RadioIndicator--N9lomNF.js";const{expect:r,fn:c,userEvent:u,within:d}=__STORYBOOK_MODULE_TEST__;function h(e){const[t,s]=m.useState(e.value);return i.jsx(p,{defaultOpen:[e.sectionValue],children:i.jsx(l,{...e,value:t,onValueChange:n=>{s(n),e.onValueChange(n)}})})}const pe={title:"Design System Package/Filtering/Single Choice Filter",component:l,args:{sectionValue:"owner",title:"Owner",options:[{value:"all",label:"All"},{value:"mine",label:"Mine"},{value:"shared",label:"Shared with me"}],value:"all",defaultValue:"all",onValueChange:c(),labels:{clear:"Clear",clearFilter:e=>`Clear ${e} filter`}},render:e=>i.jsx(h,{...e},e.value),parameters:{docs:{description:{component:"Use a single-choice sidebar filter when exactly one option stays selected. The default counts as zero. Selecting any other option adds one active filter with the option label as its summary. Clear restores the default. The host supplies labels, option values and query behavior."}}}},o={},a={args:{value:"shared"},play:async({canvasElement:e})=>{const t=d(e);await r(t.getByRole("radio",{name:"Shared with me"})).toBeChecked(),await u.click(t.getByRole("button",{name:"Clear Owner filter"})),await r(t.getByRole("radio",{name:"All"})).toBeChecked(),await r(t.getByRole("button",{name:"Owner"})).toHaveFocus()}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:"{}",...o.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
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
