import{j as i,r as m}from"./iframe-eRYvOw86.js";import{S as l,F as p}from"./single-choice-filter-Cg9D4Tik.js";import"./preload-helper-PPVm8Dsz.js";import"./active-filters-I4oLDwq3.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./chevron-down-BSI7D47D.js";import"./createLucideIcon-Bs1u60wE.js";import"./AccordionPanel-D_qy6JAV.js";import"./useControlled-BsRZdy4-.js";import"./useIsoLayoutEffect-BQZ1XA5L.js";import"./useRenderElement-vnBGb2Z-.js";import"./CompositeList-3c8T0GBJ.js";import"./useCompositeListItem-DGNYRdpi.js";import"./useBaseUiId-BjyiwiDb.js";import"./reason-parts-BVRH_-Gm.js";import"./useCollapsiblePanel-7SyMgPor.js";import"./useTransitionStatus-R4AAsuWI.js";import"./useAnimationFrame-HZjBZgyl.js";import"./useOnMount-ZHsuRraI.js";import"./formatErrorMessage-ChoxhDD1.js";import"./addEventListener-C7Nm7Zds.js";import"./useTimeout-DsJP0p7K.js";import"./useValueAsRef-LVfBWa3I.js";import"./useOpenChangeComplete-CuCfZQ_w.js";import"./index-pX3PtzFR.js";import"./index-Cut7TVVc.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useButton-CamXUw3F.js";import"./RadioGroup-VON7mQ05.js";import"./visuallyHidden-BsIGJQ4u.js";import"./useSetFieldFocused-DOp7jiMv.js";import"./CompositeRoot-CRSxsRZs.js";import"./isElementDisabled-CwHw_lZC.js";import"./composite-DrRmP47D.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./DirectionContext-nbmJR6IC.js";import"./CompositeItem-BT4Mmlew.js";import"./useCompositeItem-CUif57Fl.js";import"./FieldItemContext-lhpZAta2.js";import"./useAriaLabelledBy-DegSdZJX.js";import"./serializeValue-B8e3iXO-.js";import"./useValueChanged-DX_JfOQS.js";import"./radio-group-Cc2ODaLc.js";/* empty css                 */import"./check-DA-jlwii.js";import"./circle-BU4vaz9M.js";import"./RadioIndicator-nn1sZhZC.js";const{expect:r,fn:c,userEvent:u,within:d}=__STORYBOOK_MODULE_TEST__;function h(e){const[t,s]=m.useState(e.value);return i.jsx(p,{defaultOpen:[e.sectionValue],children:i.jsx(l,{...e,value:t,onValueChange:n=>{s(n),e.onValueChange(n)}})})}const pe={title:"Design System Package/Filtering/Single Choice Filter",component:l,args:{sectionValue:"owner",title:"Owner",options:[{value:"all",label:"All"},{value:"mine",label:"Mine"},{value:"shared",label:"Shared with me"}],value:"all",defaultValue:"all",onValueChange:c(),labels:{clear:"Clear",clearFilter:e=>`Clear ${e} filter`}},render:e=>i.jsx(h,{...e},e.value),parameters:{docs:{description:{component:"Use a single-choice sidebar filter when exactly one option stays selected. The default counts as zero. Selecting any other option adds one active filter with the option label as its summary. Clear restores the default. The host supplies labels, option values and query behavior."}}}},o={},a={args:{value:"shared"},play:async({canvasElement:e})=>{const t=d(e);await r(t.getByRole("radio",{name:"Shared with me"})).toBeChecked(),await u.click(t.getByRole("button",{name:"Clear Owner filter"})),await r(t.getByRole("radio",{name:"All"})).toBeChecked(),await r(t.getByRole("button",{name:"Owner"})).toHaveFocus()}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:"{}",...o.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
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
