import{j as i,r as m}from"./iframe-CZds3Nmi.js";import{S as l,F as p}from"./single-choice-filter-ZfrwKzbd.js";import"./preload-helper-PPVm8Dsz.js";import"./active-filters-DPJ0qWzs.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./chevron-down-CViTozuN.js";import"./createLucideIcon-CVhTqvCJ.js";import"./AccordionPanel-Dm2rFMjJ.js";import"./useControlled-DV7XlJyX.js";import"./useIsoLayoutEffect-BhTIgTBg.js";import"./useRenderElement-Jiz1Mf5I.js";import"./CompositeList-DRBvFZvJ.js";import"./useCompositeListItem-Dj_0uO-x.js";import"./useBaseUiId-ZC-g1mXn.js";import"./reason-parts-BFZUuxTB.js";import"./useCollapsiblePanel-CWhh6dQX.js";import"./useTransitionStatus-BQz3z_De.js";import"./useAnimationFrame-C_qjIHVs.js";import"./useOnMount-CbgvP3Rv.js";import"./formatErrorMessage-ChoxhDD1.js";import"./addEventListener-C7Nm7Zds.js";import"./useTimeout-CLF3jNTG.js";import"./useValueAsRef-DzSGV2oH.js";import"./useOpenChangeComplete-mJ9JcUhe.js";import"./index-Yx03HwZS.js";import"./index-7gctNrpS.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useButton-y_CIMUVP.js";import"./RadioIndicator-C2hdwB9n.js";import"./composite-DrRmP47D.js";import"./CompositeRoot-R1FPcSOc.js";import"./isElementDisabled-CwHw_lZC.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./DirectionContext-DQuLeaxx.js";import"./useLabelableId-BlNuCMBL.js";import"./useValueChanged-Bvi2gPdp.js";import"./visuallyHidden-BsIGJQ4u.js";import"./CompositeItem-34UDzA59.js";import"./useCompositeItem-CIynQEw3.js";import"./FieldItemContext-CJDDs-Hc.js";import"./useAriaLabelledBy-Dc1F1lbL.js";import"./serializeValue-B8e3iXO-.js";import"./radio-group-BoI4zL9c.js";/* empty css                 */import"./check-rb3aQ8fh.js";import"./circle-BZW8JOpk.js";const{expect:r,fn:c,userEvent:u,within:d}=__STORYBOOK_MODULE_TEST__;function h(e){const[t,s]=m.useState(e.value);return i.jsx(p,{defaultOpen:[e.sectionValue],children:i.jsx(l,{...e,value:t,onValueChange:n=>{s(n),e.onValueChange(n)}})})}const me={title:"Design System Package/Filtering/Single Choice Filter",component:l,args:{sectionValue:"owner",title:"Owner",options:[{value:"all",label:"All"},{value:"mine",label:"Mine"},{value:"shared",label:"Shared with me"}],value:"all",defaultValue:"all",onValueChange:c(),labels:{clear:"Clear",clearFilter:e=>`Clear ${e} filter`}},render:e=>i.jsx(h,{...e},e.value),parameters:{docs:{description:{component:"Use a single-choice sidebar filter when exactly one option stays selected. The default counts as zero. Selecting any other option adds one active filter with the option label as its summary. Clear restores the default. The host supplies labels, option values and query behavior."}}}},a={},o={args:{value:"shared"},play:async({canvasElement:e})=>{const t=d(e);await r(t.getByRole("radio",{name:"Shared with me"})).toBeChecked(),await u.click(t.getByRole("button",{name:"Clear Owner filter"})),await r(t.getByRole("radio",{name:"All"})).toBeChecked(),await r(t.getByRole("button",{name:"Owner"})).toHaveFocus()}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:"{}",...a.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
