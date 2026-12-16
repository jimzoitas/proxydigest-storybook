import{j as a}from"./iframe-BrubTaL8.js";/* empty css                      */import{u as d,q as l}from"./store-CV1ThyiD.js";import{B as v}from"./button-CFUSI4Kq.js";import{A as c}from"./autosave-status-DB0Xz33A.js";import"./preload-helper-PPVm8Dsz.js";import"./index-BQtWxsvZ.js";import"./helpers-DmgWJGJt.js";import"./constants-_pE4wszD.js";import"./format-D69T2INk.js";import"./enums-Cq6SdZPR.js";import"./schemas-C5jySIcZ.js";import"./lightbulb-Blo1MEiY.js";import"./createLucideIcon-Bu2x5cpl.js";import"./scale-gEVL6d7m.js";import"./flask-conical-BvFq9VrF.js";import"./square-pen-BIq7Mqsb.js";import"./index-5lOJA0iY.js";import"./index-BYOGT22U.js";import"./index-B7xg0Png.js";import"./comparison-chart-palette-_CWBs03y.js";import"./resolved-token-value-FJX-5wiF.js";import"./nutritionInfo.constants-D8rbvAEt.js";import"./index-B8k91cqS.js";import"./clsx-B-dksMZM.js";import"./slot-BSicZg6k.js";import"./useRender-QVDTRp8E.js";import"./useRenderElement-CeePj39s.js";import"./Indicator-Tg1aAKFA.js";import"./cn-a2cGjBH1.js";import"./Button-0Z12Q3xW.js";import"./useButton-BaD7nFHk.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-BNl-ed6I.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-DLgwbxwD.js";import"./utils-M6QGW1UD.js";import"./TooltipProvider-91QuEQOr.js";import"./ReactStore-Ps-UWKrB.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-C9jRm6d3.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-B9rFqith.js";import"./with-selector-DFqxk3FR.js";import"./FloatingRootStore-BbG_-Eiv.js";import"./useOpenChangeComplete-BFw_zrFx.js";import"./useAnimationFrame-Jz9wGPNK.js";import"./useOnMount-Btkzxq5S.js";import"./useTimeout-DuJySYIr.js";import"./useTransitionStatus-DEyCjyk1.js";import"./store-DaWY83ZS.js";import"./useValueAsRef-DbIyIU0g.js";import"./useBaseUiId-HimflKzK.js";import"./safePolygon-kry6DhSZ.js";import"./useFocus-DePNnZcw.js";import"./usePopupHandleStore-B_mji-eE.js";import"./FloatingPortalLite-Dkk4UGAI.js";import"./usePositioner-CDWxFGvk.js";import"./DirectionContext-Bz-5iaJO.js";import"./ProxyLoader-Cge4cdnJ.js";import"./numeric-defaults-DSEJjs7i.js";import"./useTranslation-BtSfbbd6.js";import"./circle-check-DigSBcyM.js";import"./circle-alert-RuPAKw1v.js";const{expect:o,userEvent:e,within:m}=__STORYBOOK_MODULE_TEST__,Ut={title:"Patterns/Autosave",tags:["autodocs"],id:"proxy-reusables-autosavestatus",component:c,args:{entityKey:"formula"},parameters:{store:{preloadedState:{ui:{showUpdateErrors:{formula:["Recipe name is required","Select at least one ingredient"]}}}}}};function S(){const p=d();return a.jsxs("section",{className:"pf-story-stack","aria-label":"Recipe save feedback",children:[a.jsxs("div",{className:"pf-story-toolbar",children:[a.jsx("span",{children:"Oat drink"}),a.jsx(c,{entityKey:"formula"})]}),a.jsx("div",{className:"pf-story-wrapping-actions",children:["loading","success","error","idle"].map(t=>a.jsx(v,{variant:"outline",onClick:()=>p(l({key:"formula",value:t})),children:t},t))})]})}const r={parameters:{store:{preloadedState:{ui:{showUpdateState:{formula:"loading"}}}}}},n={parameters:{store:{preloadedState:{ui:{showUpdateState:{formula:"success"}}}}}},i={parameters:{store:{preloadedState:{ui:{showUpdateState:{formula:"error"}}}}}},s={render:()=>a.jsx(S,{}),play:async({canvasElement:p})=>{const t=m(p);await e.click(t.getByRole("button",{name:"loading"})),await o(t.getByRole("status")).toHaveTextContent("Saving…"),await e.click(t.getByRole("button",{name:"success"})),await o(t.getByRole("status")).toHaveTextContent("Saved"),await e.click(t.getByRole("button",{name:"error"}));const u=t.getByRole("button",{name:"Save failed. Show details"});await e.tab({shift:!0}),await e.tab({shift:!0}),await e.tab({shift:!0}),await o(await m(document.body).findByRole("tooltip")).toHaveTextContent("Recipe name is required"),await e.keyboard("{Escape}"),await o(u).toHaveFocus()}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  parameters: {
    store: {
      preloadedState: {
        ui: {
          showUpdateState: {
            formula: "loading"
          }
        }
      }
    }
  }
}`,...r.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  parameters: {
    store: {
      preloadedState: {
        ui: {
          showUpdateState: {
            formula: "success"
          }
        }
      }
    }
  }
}`,...n.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  parameters: {
    store: {
      preloadedState: {
        ui: {
          showUpdateState: {
            formula: "error"
          }
        }
      }
    }
  }
}`,...i.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  render: () => <SaveJourney />,
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole("button", {
      name: "loading"
    }));
    await expect(canvas.getByRole("status")).toHaveTextContent("Saving…");
    await userEvent.click(canvas.getByRole("button", {
      name: "success"
    }));
    await expect(canvas.getByRole("status")).toHaveTextContent("Saved");
    await userEvent.click(canvas.getByRole("button", {
      name: "error"
    }));
    const details = canvas.getByRole("button", {
      name: "Save failed. Show details"
    });
    await userEvent.tab({
      shift: true
    });
    await userEvent.tab({
      shift: true
    });
    await userEvent.tab({
      shift: true
    });
    await expect(await within(document.body).findByRole("tooltip")).toHaveTextContent("Recipe name is required");
    await userEvent.keyboard("{Escape}");
    await expect(details).toHaveFocus();
  }
}`,...s.parameters?.docs?.source}}};const Ht=["Saving","Saved","Failed","StateJourney"];export{i as Failed,n as Saved,r as Saving,s as StateJourney,Ht as __namedExportsOrder,Ut as default};
