import{j as i,r as m}from"./iframe-BJPhTSVj.js";import{S as l,F as p}from"./single-choice-filter-C76NtyUa.js";import"./preload-helper-PPVm8Dsz.js";import"./active-filters-Hw7fjkon.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./chevron-down-vTDqNmhx.js";import"./createLucideIcon-CH0PnAE3.js";import"./AccordionPanel-B1OqthmI.js";import"./useControlled-CYSaRgbl.js";import"./useIsoLayoutEffect-oPjJkccr.js";import"./useRenderElement-C3-wVARa.js";import"./CompositeList-C_gIorVt.js";import"./useCompositeListItem-B6dsg7A9.js";import"./useBaseUiId-BDhvD_JV.js";import"./reason-parts-AyFcZmhC.js";import"./useCollapsiblePanel-yT0bmC0B.js";import"./useTransitionStatus-C3AGCTBL.js";import"./useAnimationFrame-DSEFFSA4.js";import"./useOnMount-Dxorz7qB.js";import"./formatErrorMessage-ChoxhDD1.js";import"./addEventListener-C7Nm7Zds.js";import"./useTimeout-BChmvQ44.js";import"./useValueAsRef-DU5ViY2x.js";import"./useOpenChangeComplete-CIZis-_p.js";import"./index-Cwryxs7i.js";import"./index-Dw4PVXox.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useButton-DXs3YpkN.js";import"./RadioGroup-B5oL0Lqu.js";import"./visuallyHidden-BsIGJQ4u.js";import"./useSetFieldFocused-DwLC1py3.js";import"./CompositeRoot-CLTl6hDI.js";import"./isElementDisabled-CwHw_lZC.js";import"./composite-DrRmP47D.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./DirectionContext-ByosEJuG.js";import"./CompositeItem-D6nMT1ya.js";import"./useCompositeItem-TIXuXTqb.js";import"./FieldItemContext-DSoFJWm7.js";import"./useAriaLabelledBy-CM4GeXME.js";import"./serializeValue-B8e3iXO-.js";import"./useValueChanged-DA8EmtLD.js";import"./radio-group-RYxyUvDB.js";/* empty css                 */import"./check-KrHF4x1n.js";import"./circle-Cgca1FFA.js";import"./RadioIndicator-CvpCShZL.js";const{expect:r,fn:c,userEvent:u,within:d}=__STORYBOOK_MODULE_TEST__;function h(e){const[t,s]=m.useState(e.value);return i.jsx(p,{defaultOpen:[e.sectionValue],children:i.jsx(l,{...e,value:t,onValueChange:n=>{s(n),e.onValueChange(n)}})})}const pe={title:"Design System Package/Filtering/Single Choice Filter",component:l,args:{sectionValue:"owner",title:"Owner",options:[{value:"all",label:"All"},{value:"mine",label:"Mine"},{value:"shared",label:"Shared with me"}],value:"all",defaultValue:"all",onValueChange:c(),labels:{clear:"Clear",clearFilter:e=>`Clear ${e} filter`}},render:e=>i.jsx(h,{...e},e.value),parameters:{docs:{description:{component:"Use a single-choice sidebar filter when exactly one option stays selected. The default counts as zero. Selecting any other option adds one active filter with the option label as its summary. Clear restores the default. The host supplies labels, option values and query behavior."}}}},o={},a={args:{value:"shared"},play:async({canvasElement:e})=>{const t=d(e);await r(t.getByRole("radio",{name:"Shared with me"})).toBeChecked(),await u.click(t.getByRole("button",{name:"Clear Owner filter"})),await r(t.getByRole("radio",{name:"All"})).toBeChecked(),await r(t.getByRole("button",{name:"Owner"})).toHaveFocus()}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:"{}",...o.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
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
