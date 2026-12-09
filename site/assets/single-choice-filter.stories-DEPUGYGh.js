import{j as i,r as m}from"./iframe-B7IXMWwg.js";import{S as l,F as p}from"./single-choice-filter-BMDvMIsC.js";import"./preload-helper-PPVm8Dsz.js";import"./active-filters-DOREDS8F.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./chevron-down-BpU-ijxo.js";import"./createLucideIcon-BasYUFmS.js";import"./AccordionPanel-CSoZzuDq.js";import"./useControlled-CZbdfj3R.js";import"./useIsoLayoutEffect-Dz4mrs7I.js";import"./useRenderElement-CqUEyVHp.js";import"./CompositeList-Wxg_CY4c.js";import"./useCompositeListItem-Dlj0qHb9.js";import"./useBaseUiId-CZXOX6yR.js";import"./reason-parts-DfEDQ4pH.js";import"./useCollapsiblePanel-BEaghON9.js";import"./useTransitionStatus-CCn15hfg.js";import"./useAnimationFrame-A0KrBL7n.js";import"./useOnMount-B6H1YElu.js";import"./formatErrorMessage-ChoxhDD1.js";import"./addEventListener-C7Nm7Zds.js";import"./useTimeout-mrhg2LMr.js";import"./useValueAsRef-CWQE_d3t.js";import"./useOpenChangeComplete-BA6poHOd.js";import"./index-Bq5H0S8f.js";import"./index-CMbNDnbA.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useButton-BjxGNfbt.js";import"./RadioIndicator-Bb3IdKdm.js";import"./composite-DrRmP47D.js";import"./CompositeRoot-BdrSy_qV.js";import"./isElementDisabled-CwHw_lZC.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./DirectionContext-Dc4Jy2Ff.js";import"./useLabelableId-hx31X1sR.js";import"./useValueChanged-DgNTcbeq.js";import"./visuallyHidden-BsIGJQ4u.js";import"./CompositeItem-CWpt5v7Z.js";import"./useCompositeItem-B_Uvmwea.js";import"./FieldItemContext-DJcl1msP.js";import"./useAriaLabelledBy-c4LOp9Qe.js";import"./serializeValue-B8e3iXO-.js";import"./radio-group-yKyyeXd5.js";/* empty css                 */import"./check-qw--Dt8h.js";import"./circle-1N0kKWMQ.js";const{expect:r,fn:c,userEvent:u,within:d}=__STORYBOOK_MODULE_TEST__;function h(e){const[t,s]=m.useState(e.value);return i.jsx(p,{defaultOpen:[e.sectionValue],children:i.jsx(l,{...e,value:t,onValueChange:n=>{s(n),e.onValueChange(n)}})})}const me={title:"Design System Package/Filtering/Single Choice Filter",component:l,args:{sectionValue:"owner",title:"Owner",options:[{value:"all",label:"All"},{value:"mine",label:"Mine"},{value:"shared",label:"Shared with me"}],value:"all",defaultValue:"all",onValueChange:c(),labels:{clear:"Clear",clearFilter:e=>`Clear ${e} filter`}},render:e=>i.jsx(h,{...e},e.value),parameters:{docs:{description:{component:"Use a single-choice sidebar filter when exactly one option stays selected. The default counts as zero. Selecting any other option adds one active filter with the option label as its summary. Clear restores the default. The host supplies labels, option values and query behavior."}}}},a={},o={args:{value:"shared"},play:async({canvasElement:e})=>{const t=d(e);await r(t.getByRole("radio",{name:"Shared with me"})).toBeChecked(),await u.click(t.getByRole("button",{name:"Clear Owner filter"})),await r(t.getByRole("radio",{name:"All"})).toBeChecked(),await r(t.getByRole("button",{name:"Owner"})).toHaveFocus()}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:"{}",...a.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
