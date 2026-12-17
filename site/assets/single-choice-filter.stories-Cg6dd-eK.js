import{j as i,r as m}from"./iframe-DEU6feR7.js";import{S as l,F as p}from"./single-choice-filter-BQdMSr7U.js";import"./preload-helper-PPVm8Dsz.js";import"./active-filters-B_HU2_oK.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./chevron-down-IU1NNf_v.js";import"./createLucideIcon-BWTJZ1Gi.js";import"./AccordionPanel-gP1qKVel.js";import"./useControlled-Bl_Tf52L.js";import"./useIsoLayoutEffect-eFirgy1f.js";import"./useRenderElement-BkwgBjv5.js";import"./CompositeList-DU8ACQN4.js";import"./useCompositeListItem-Bqh3KXw2.js";import"./useBaseUiId-CQKxJGPl.js";import"./reason-parts-By99HkhO.js";import"./useCollapsiblePanel-DeXVFawN.js";import"./useTransitionStatus-DId1IvSK.js";import"./useAnimationFrame-DpZaAVFN.js";import"./useOnMount-BTQSj1vw.js";import"./formatErrorMessage-ChoxhDD1.js";import"./addEventListener-C7Nm7Zds.js";import"./useTimeout-BK4yzbXL.js";import"./useValueAsRef-D9Z_UHGo.js";import"./useOpenChangeComplete-BU5jD-gp.js";import"./index-BhTKgOFO.js";import"./index-ClDh2sqE.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useButton-D0JKX7xW.js";import"./RadioGroup-D-8iuT5A.js";import"./visuallyHidden-BsIGJQ4u.js";import"./useSetFieldFocused-vKjyMNl9.js";import"./CompositeRoot-CJoHBDMS.js";import"./isElementDisabled-CwHw_lZC.js";import"./composite-DrRmP47D.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./DirectionContext-DcBZpP7w.js";import"./CompositeItem-DGwaDaKQ.js";import"./useCompositeItem-CNwSSrIx.js";import"./FieldItemContext-o9mXfjsW.js";import"./useAriaLabelledBy-DY2o9WbX.js";import"./serializeValue-B8e3iXO-.js";import"./useValueChanged-BL5XN7TM.js";import"./radio-group-BQKt04ZN.js";/* empty css                 */import"./check-DPRPHTzp.js";import"./circle-DBcmcNAP.js";import"./RadioIndicator-CEVYLxx5.js";const{expect:r,fn:c,userEvent:u,within:d}=__STORYBOOK_MODULE_TEST__;function h(e){const[t,s]=m.useState(e.value);return i.jsx(p,{defaultOpen:[e.sectionValue],children:i.jsx(l,{...e,value:t,onValueChange:n=>{s(n),e.onValueChange(n)}})})}const pe={title:"Design System Package/Filtering/Single Choice Filter",component:l,args:{sectionValue:"owner",title:"Owner",options:[{value:"all",label:"All"},{value:"mine",label:"Mine"},{value:"shared",label:"Shared with me"}],value:"all",defaultValue:"all",onValueChange:c(),labels:{clear:"Clear",clearFilter:e=>`Clear ${e} filter`}},render:e=>i.jsx(h,{...e},e.value),parameters:{docs:{description:{component:"Use a single-choice sidebar filter when exactly one option stays selected. The default counts as zero. Selecting any other option adds one active filter with the option label as its summary. Clear restores the default. The host supplies labels, option values and query behavior."}}}},o={},a={args:{value:"shared"},play:async({canvasElement:e})=>{const t=d(e);await r(t.getByRole("radio",{name:"Shared with me"})).toBeChecked(),await u.click(t.getByRole("button",{name:"Clear Owner filter"})),await r(t.getByRole("radio",{name:"All"})).toBeChecked(),await r(t.getByRole("button",{name:"Owner"})).toHaveFocus()}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:"{}",...o.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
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
