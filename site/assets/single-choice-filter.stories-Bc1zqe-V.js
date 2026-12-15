import{j as i,r as m}from"./iframe-s0aXOyGa.js";import{S as l,F as p}from"./single-choice-filter-C37bLr2M.js";import"./preload-helper-PPVm8Dsz.js";import"./active-filters-BgXTAsJj.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./chevron-down-Diey5L-K.js";import"./createLucideIcon-CNdy6lwZ.js";import"./AccordionPanel-CjgiC9d2.js";import"./useControlled-Cq0C4lvv.js";import"./useIsoLayoutEffect-D8bKmNwY.js";import"./useRenderElement-eKtv2XOk.js";import"./CompositeList-MNlTAJnD.js";import"./useCompositeListItem-CRbieUFt.js";import"./useBaseUiId-cydhWesF.js";import"./reason-parts-7M7vSnFK.js";import"./useCollapsiblePanel-Due54whi.js";import"./useTransitionStatus-Cq59CUAE.js";import"./useAnimationFrame-2YZ3o4py.js";import"./useOnMount-FUZjrhRB.js";import"./formatErrorMessage-ChoxhDD1.js";import"./addEventListener-C7Nm7Zds.js";import"./useTimeout-CMWV3kfb.js";import"./useValueAsRef-xkGhhc4t.js";import"./useOpenChangeComplete-_KfR50d9.js";import"./index-DXvvVb4M.js";import"./index-7AsDh9KP.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useButton-X21k1q-e.js";import"./RadioGroup-QOVtxY7n.js";import"./visuallyHidden-BsIGJQ4u.js";import"./useSetFieldFocused-cp78KfDI.js";import"./CompositeRoot-Cat3ugpq.js";import"./isElementDisabled-CwHw_lZC.js";import"./composite-DrRmP47D.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./DirectionContext-Cds2vXuv.js";import"./CompositeItem-9KpzOc0a.js";import"./useCompositeItem-C0D9ga51.js";import"./FieldItemContext-CY9SfOFq.js";import"./useAriaLabelledBy-CAtAJR9u.js";import"./serializeValue-B8e3iXO-.js";import"./useValueChanged-C0C-CI90.js";import"./radio-group-oPSZB_dR.js";/* empty css                 */import"./check-DsK6ZZhw.js";import"./circle-BX8p-9YH.js";import"./RadioIndicator-Dg5oBCLv.js";const{expect:r,fn:c,userEvent:u,within:d}=__STORYBOOK_MODULE_TEST__;function h(e){const[t,s]=m.useState(e.value);return i.jsx(p,{defaultOpen:[e.sectionValue],children:i.jsx(l,{...e,value:t,onValueChange:n=>{s(n),e.onValueChange(n)}})})}const pe={title:"Design System Package/Filtering/Single Choice Filter",component:l,args:{sectionValue:"owner",title:"Owner",options:[{value:"all",label:"All"},{value:"mine",label:"Mine"},{value:"shared",label:"Shared with me"}],value:"all",defaultValue:"all",onValueChange:c(),labels:{clear:"Clear",clearFilter:e=>`Clear ${e} filter`}},render:e=>i.jsx(h,{...e},e.value),parameters:{docs:{description:{component:"Use a single-choice sidebar filter when exactly one option stays selected. The default counts as zero. Selecting any other option adds one active filter with the option label as its summary. Clear restores the default. The host supplies labels, option values and query behavior."}}}},o={},a={args:{value:"shared"},play:async({canvasElement:e})=>{const t=d(e);await r(t.getByRole("radio",{name:"Shared with me"})).toBeChecked(),await u.click(t.getByRole("button",{name:"Clear Owner filter"})),await r(t.getByRole("radio",{name:"All"})).toBeChecked(),await r(t.getByRole("button",{name:"Owner"})).toHaveFocus()}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:"{}",...o.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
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
