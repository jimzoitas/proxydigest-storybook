import{j as i,r as m}from"./iframe-Dmyngb4V.js";import{S as l,F as p}from"./single-choice-filter-HXsaYaeo.js";import"./preload-helper-PPVm8Dsz.js";import"./active-filters-CnRKdwJf.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./chevron-down-BqOBD6cm.js";import"./createLucideIcon-JdDLLUQY.js";import"./AccordionPanel-6DSgrKjz.js";import"./useControlled-C6xPHDDD.js";import"./useIsoLayoutEffect-CzffXN8j.js";import"./useRenderElement-B1YAQvgS.js";import"./CompositeList-Cgh2raBd.js";import"./useCompositeListItem-BAgwE973.js";import"./useBaseUiId-1t8gcawr.js";import"./reason-parts-Du4czrXG.js";import"./useCollapsiblePanel-Chv4imT4.js";import"./useTransitionStatus-scB9qa2X.js";import"./useAnimationFrame-B5uLvDAm.js";import"./useOnMount-BpUexqoz.js";import"./formatErrorMessage-ChoxhDD1.js";import"./addEventListener-C7Nm7Zds.js";import"./useTimeout-XQb_tROR.js";import"./useValueAsRef-CUrVVf3V.js";import"./useOpenChangeComplete-D6xI54gw.js";import"./index-BbyXlttI.js";import"./index-BfUWrE72.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useButton-QOnxzq6X.js";import"./RadioGroup-Cplwe_Fl.js";import"./visuallyHidden-BsIGJQ4u.js";import"./useSetFieldFocused-DzSOvDcp.js";import"./CompositeRoot-BYkGJDPI.js";import"./isElementDisabled-CwHw_lZC.js";import"./composite-DrRmP47D.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./DirectionContext-DtFFlKuG.js";import"./CompositeItem-kEdsMo_t.js";import"./useCompositeItem-Cg_zRggx.js";import"./FieldItemContext-CFUFZsTd.js";import"./useAriaLabelledBy-XK4jpGq_.js";import"./serializeValue-B8e3iXO-.js";import"./useValueChanged-Bya6pv8p.js";import"./radio-group-oAKiXnRw.js";/* empty css                 */import"./check-DfX2Qbgo.js";import"./circle-CaG-wMOo.js";import"./RadioIndicator-jJa7MPo0.js";const{expect:r,fn:c,userEvent:u,within:d}=__STORYBOOK_MODULE_TEST__;function h(e){const[t,s]=m.useState(e.value);return i.jsx(p,{defaultOpen:[e.sectionValue],children:i.jsx(l,{...e,value:t,onValueChange:n=>{s(n),e.onValueChange(n)}})})}const pe={title:"Design System Package/Filtering/Single Choice Filter",component:l,args:{sectionValue:"owner",title:"Owner",options:[{value:"all",label:"All"},{value:"mine",label:"Mine"},{value:"shared",label:"Shared with me"}],value:"all",defaultValue:"all",onValueChange:c(),labels:{clear:"Clear",clearFilter:e=>`Clear ${e} filter`}},render:e=>i.jsx(h,{...e},e.value),parameters:{docs:{description:{component:"Use a single-choice sidebar filter when exactly one option stays selected. The default counts as zero. Selecting any other option adds one active filter with the option label as its summary. Clear restores the default. The host supplies labels, option values and query behavior."}}}},o={},a={args:{value:"shared"},play:async({canvasElement:e})=>{const t=d(e);await r(t.getByRole("radio",{name:"Shared with me"})).toBeChecked(),await u.click(t.getByRole("button",{name:"Clear Owner filter"})),await r(t.getByRole("radio",{name:"All"})).toBeChecked(),await r(t.getByRole("button",{name:"Owner"})).toHaveFocus()}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:"{}",...o.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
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
