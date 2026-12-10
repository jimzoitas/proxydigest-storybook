import{j as i,r as m}from"./iframe-BhKa0GNu.js";import{S as l,F as p}from"./single-choice-filter-9BjZVfxM.js";import"./preload-helper-PPVm8Dsz.js";import"./active-filters-BIugPNCb.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./chevron-down-Ch0-EW4g.js";import"./createLucideIcon-BwX9JT-m.js";import"./AccordionPanel-CoGyTUWr.js";import"./useControlled-C8_DKq76.js";import"./useIsoLayoutEffect-DvAeRvgl.js";import"./useRenderElement-5fdFf-l4.js";import"./CompositeList-D2CI37_2.js";import"./useCompositeListItem-Cyra49Vd.js";import"./useBaseUiId-B7Zp4TeC.js";import"./reason-parts-Bz69Grpi.js";import"./useCollapsiblePanel-_xOLQ5Vm.js";import"./useTransitionStatus-CCL0Hog4.js";import"./useAnimationFrame-DV8Kk6ex.js";import"./useOnMount-D93ZSx1R.js";import"./formatErrorMessage-ChoxhDD1.js";import"./addEventListener-C7Nm7Zds.js";import"./useTimeout-B3EjDRAO.js";import"./useValueAsRef-bi8NAT9g.js";import"./useOpenChangeComplete-kuUdN9_i.js";import"./index-C_3Wkv_i.js";import"./index-CcSskDXK.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useButton-DZ6D0Hct.js";import"./RadioIndicator-BEYM4kmC.js";import"./composite-DrRmP47D.js";import"./CompositeRoot-Bx-1BI1W.js";import"./isElementDisabled-CwHw_lZC.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./DirectionContext-C78ilktf.js";import"./useLabelableId-D6i3XZx9.js";import"./useValueChanged-B-hL8IzN.js";import"./visuallyHidden-BsIGJQ4u.js";import"./CompositeItem-DBPjHSaG.js";import"./useCompositeItem-BfzzEvL3.js";import"./FieldItemContext-BoYYBIjI.js";import"./useAriaLabelledBy-CVlypDVh.js";import"./serializeValue-B8e3iXO-.js";import"./radio-group-ZUiQv1Xi.js";/* empty css                 */import"./check-Dhc74TfD.js";import"./circle-DsZDmW76.js";const{expect:r,fn:c,userEvent:u,within:d}=__STORYBOOK_MODULE_TEST__;function h(e){const[t,s]=m.useState(e.value);return i.jsx(p,{defaultOpen:[e.sectionValue],children:i.jsx(l,{...e,value:t,onValueChange:n=>{s(n),e.onValueChange(n)}})})}const me={title:"Design System Package/Filtering/Single Choice Filter",component:l,args:{sectionValue:"owner",title:"Owner",options:[{value:"all",label:"All"},{value:"mine",label:"Mine"},{value:"shared",label:"Shared with me"}],value:"all",defaultValue:"all",onValueChange:c(),labels:{clear:"Clear",clearFilter:e=>`Clear ${e} filter`}},render:e=>i.jsx(h,{...e},e.value),parameters:{docs:{description:{component:"Use a single-choice sidebar filter when exactly one option stays selected. The default counts as zero. Selecting any other option adds one active filter with the option label as its summary. Clear restores the default. The host supplies labels, option values and query behavior."}}}},a={},o={args:{value:"shared"},play:async({canvasElement:e})=>{const t=d(e);await r(t.getByRole("radio",{name:"Shared with me"})).toBeChecked(),await u.click(t.getByRole("button",{name:"Clear Owner filter"})),await r(t.getByRole("radio",{name:"All"})).toBeChecked(),await r(t.getByRole("button",{name:"Owner"})).toHaveFocus()}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:"{}",...a.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
